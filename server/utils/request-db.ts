import { db } from './db'
import type { SessionUser } from './session'
export async function getRequest(id: string, user: SessionUser) {
  const result = await db().query(`SELECT r.id::text, ('#' || (1000+r.id)) AS number, r.title, r.description, c.name AS client,
    coalesce(a.name,'Не назначен') AS assignee, r.status,r.priority,r.created_at AS "createdAt",r.updated_at AS "updatedAt",r.version,
    coalesce((SELECT json_agg(json_build_object('id',cm.id::text,'author',u.name,'role',u.role,'at',cm.created_at,'text',cm.text) ORDER BY cm.created_at) FROM comments cm JOIN users u ON u.id=cm.author_id WHERE cm.request_id=r.id),'[]'::json) AS comments,
    '[]'::json AS timeline FROM requests r JOIN customers c ON c.id=r.customer_id LEFT JOIN users a ON a.id=r.assignee_id
    WHERE r.id::text=$1 AND ($2 <> 'client' OR r.created_by::text=$3)`, [id,user.role,user.id])
  return result.rows[0] as Record<string, unknown> | undefined
}
