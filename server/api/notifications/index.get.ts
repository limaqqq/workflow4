import { requireUser } from '../../utils/session'
import { db } from '../../utils/db'
export default defineEventHandler(async event => { const user=await requireUser(event); return (await db().query('SELECT id::text,request_id::text AS "requestId",kind,message,created_at AS "createdAt",read_at AS "readAt" FROM notifications WHERE user_id::text=$1 ORDER BY created_at DESC LIMIT 100',[user.id])).rows })
