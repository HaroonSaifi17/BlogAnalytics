const { test } = require('node:test')
const assert = require('node:assert/strict')
const axios = require('axios')
const app = require('./server')

test('blog endpoints with a stubbed upstream', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await new Promise(resolve => server.once('listening', resolve))
  process.env.HASURA_ADMIN_SECRET = 'fixture'
  let blogs = []
  t.mock.method(axios, 'get', async () => ({ data: { blogs } }))
  const request = path => fetch('http://127.0.0.1:' + server.address().port + '/api/blog-' + path)

  assert.deepEqual(await (await request('stats')).json(), {
    total_blogs: 0, longest_title: null, privacy_blogs: 0, unique_titles: [],
  })
  blogs = [{ title: 'Privacy' }, null, {}, { title: 'Privacy' }, { title: 'Hello' }]
  assert.deepEqual(await (await request('search?query=%20PRIV%20')).json(), [blogs[0], blogs[3]])
  assert.equal((await request('search?query=a&query=b')).status, 400)
  assert.equal((await request('search?query=%20')).status, 400)
  assert.equal((await (await request('stats')).json()).privacy_blogs, 2)
  blogs = null
  assert.equal((await request('stats')).status, 502)
})
