import test from 'node:test'
import assert from 'node:assert/strict'

const root = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000'
const request = (path, options = {}) => fetch(root + path, { redirect: 'manual', ...options })

test('авторизация, ограничения роли и отзыв сессии', async () => {
  assert.equal((await request('/api/requests')).status, 401)
  const login = await request('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'client@workflow.local', password: 'workflow-demo' }) })
  assert.equal(login.status, 200)
  const cookie = login.headers.get('set-cookie')?.split(';')[0]
  assert.ok(cookie)
  const headers = { cookie, 'content-type': 'application/json' }
  assert.equal((await request('/api/requests', { headers })).status, 200)
  assert.equal((await request('/api/admin/sla', { headers })).status, 403)
  assert.equal((await request('/api/auth/logout', { method: 'POST', headers })).status, 200)
  assert.equal((await request('/api/requests', { headers })).status, 401)
})
