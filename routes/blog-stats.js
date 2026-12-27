const express = require('express')
const getBlogs = require('../blogs')
const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const blogs = await getBlogs()
    const total_blogs = blogs.length

    let longest_title_blog = blogs[0]

    for (const blog of blogs) {
      if (blog.title.length > longest_title_blog.title.length) {
        longest_title_blog = blog
      }
    }

    const privacy_blogs = blogs.filter((blog) =>
      blog.title.toLowerCase().includes('privacy'),
    )

    const unique_titles = [...new Set(blogs.map((blog) => blog.title))]

    res.json({
      total_blogs,
      longest_title: longest_title_blog?.title ?? null,
      privacy_blogs: privacy_blogs.length,
      unique_titles,
    })
  } catch (error) {
    console.error('Error:', error.message)
    res.status(502).json({ error: 'Blog service unavailable' })
  }
})

module.exports = router
