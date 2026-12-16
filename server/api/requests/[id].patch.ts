import { z } from 'zod'
import { db } from '../../utils/db'
import { requireUser } from '../../utils/session'
import { getRequest } from '../../utils/request-db'
import { canTransition, requestStatuses, type RequestStatus } from '../../../shared/utils/transitions'
const schema = z.object({ status: z.enum(requestStatuses).optional(), priority: z.enum(['low','medium','high','critical']).optional(), assigneeId: z.string().regex(/^\d+$/).nullable().optional(), reason: z.string().max(1000).optional(), version: z.number().int().positive() }).strict()
export default defineEventHandler(async event => {
  const user = await requireUser(event)
  if (user.role === 'client') throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  const parsed = schema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 400, statusMessage: 'Invalid input' })
  const input = parsed.data, id = getRouterParam(event, 'id') || ''
  const client = await db().connect()
  try {
    await client.query('BEGIN')
    const found = await client.query<{status: RequestStatus; version: number}>('SELECT status,version FROM requests WHERE id::text=$1 FOR UPDATE', [id])
    const row = found.rows[0]
    if (!row) throw createError({ statusCode: 404, statusMessage: 'Request not found' })
    if (row.version !== input.version) throw createError({ statusCode: 409, statusMessage: 'Request was modified' })
    if (input.status && input.status !== row.status && !canTransition(row.status,input.status,input.reason)) throw createError({ statusCode: 409, statusMessage: 'Invalid status transition' })
    if (input.assigneeId) {
      const assignee = await client.query("SELECT id FROM users WHERE id::text=$1 AND active AND role IN ('agent','operator','admin')", [input.assigneeId])
      if (!assignee.rowCount) throw createError({ statusCode: 409, statusMessage: 'Assignee unavailable' })
    }
    await client.query('UPDATE requests SET status=coalesce($2,status),priority=coalesce($3,priority),assignee_id=CASE WHEN $4 THEN $5::bigint ELSE assignee_id END,escalation_reason=CASE WHEN $2=\'escalated\' THEN $6 ELSE escalation_reason END,updated_at=now(),version=version+1 WHERE id::text=$1', [id,input.status ?? null,input.priority ?? null,input.assigneeId !== undefined,input.assigneeId ?? null,input.reason ?? null])
    if (input.assigneeId) await client.query("INSERT INTO notifications(user_id,request_id,kind,message) VALUES ($1,$2,'assignment','Вам назначена заявка')",[input.assigneeId,id])
    await client.query('COMMIT')
  } catch (error) { await client.query('ROLLBACK'); throw error } finally { client.release() }
  return getRequest(id,user)
})
