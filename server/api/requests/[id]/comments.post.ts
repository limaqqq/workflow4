import { z } from 'zod'
import { requireUser } from '../../../utils/session'
import { getRequest } from '../../../utils/request-db'
import { db } from '../../../utils/db'
export default defineEventHandler(async event => {
  const user = await requireUser(event), id = getRouterParam(event,'id') || ''
  if (!await getRequest(id,user)) throw createError({ statusCode: 404, statusMessage: 'Request not found' })
  const input = z.object({ text: z.string().trim().min(1).max(5000) }).strict().safeParse(await readBody(event))
  if (!input.success) throw createError({ statusCode: 400, statusMessage: 'Invalid comment' })
  await db().query('INSERT INTO comments(request_id,author_id,text) VALUES ($1,$2,$3)', [id,user.id,input.data.text])
  return getRequest(id,user)
})
