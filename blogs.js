const axios = require('axios')

async function getBlogs() {
  const secret = process.env.HASURA_ADMIN_SECRET
  if (!secret) throw new Error('Missing Hasura configuration')

  const { data } = await axios.get('https://intent-kit-16.hasura.app/api/rest/blogs', {
    headers: { 'x-hasura-admin-secret': secret },
    timeout: 8000,
    maxRedirects: 0,
  })
  if (!Array.isArray(data?.blogs)) throw new Error('Unexpected blog response')
  return data.blogs.filter(blog => typeof blog?.title === 'string')
}

module.exports = getBlogs
