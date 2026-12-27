# Blog Analytics

![Express](https://img.shields.io/badge/Express-17425B?style=flat) ![Bun](https://img.shields.io/badge/Bun-16685F?style=flat) ![Node.js](https://img.shields.io/badge/Node.js-474779?style=flat)

A small HTTP API for searching a Hasura blog feed and summarizing its titles.

## Getting started

Use Bun 1.5 and Node.js 22.12 or newer.

Set `HASURA_ADMIN_SECRET` in your shell to a valid secret for the configured Hasura service. Do not put it in source control. The server listens on port 4040.

- `GET /api/blog-stats` returns totals, the longest title, privacy count and unique titles. An empty feed returns a null longest title.
- `GET /api/blog-search?query=privacy` matches a title by case-insensitive substring. Empty or repeated queries return HTTP 400.

Run `bun run test` to exercise both endpoints against a stub feed.

```sh
bun install --frozen-lockfile
bun run start
```
