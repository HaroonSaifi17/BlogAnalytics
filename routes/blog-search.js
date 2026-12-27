const express = require('express')
const getBlogs = require('../blogs')

const router = express.Router()

router.get('/', async (req, res) => {
  const { query }  = req.query

  if (typeof query !== 'string' || !query.trim()) {
    return res.status(400).json({ error: 'Query parameter is required' })
  }

  try {
    const blogs = await getBlogs()
    const filtered_blogs = blogs.filter((blog) =>
      blog.title.toLowerCase().includes(query.trim().toLowerCase()),
    )

    res.json(filtered_blogs)
  } catch (error) {
    console.error('Error during blog search:', error.message)
    res.status(502).json({ error: 'Blog service unavailable' })
  }
})

module.exports = router
