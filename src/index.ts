import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'

const app = new Hono()

app.use('/*', serveStatic({ root: './public' }))

serve({
  fetch: app.fetch,
  port: 3000
})
