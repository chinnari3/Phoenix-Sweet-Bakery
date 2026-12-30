import "dotenv/config";
import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { z } from 'zod'
import sql from './db.js'
import { notifyOwner } from './notify.js'

const app = new Hono()

// 1. Validation rules (same as Task 1)
const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(10).max(2000),
  source_page:z.string().trim().max(100).optional(),
})

// 2. API route to save a lead
app.post('/api/leads', async (c) => {
  try {
    const body = await c.req.json()
    // Honeypot spam protection
      if (body.website) {
        return c.json({
          message: 'Thanks, we will contact you soon',
        }, 201)
      }
    const result = leadSchema.safeParse(body)

    // If input is invalid, return 400
    if (!result.success) {
      return c.json({ error: 'Invalid input. Please check your details.' }, 400)
    }

    const { name, email, phone, message, source_page } = result.data

    // Save into PostgreSQL safely
    const rows = await sql`
      INSERT INTO leads (name, email, phone, message, source_page, email_sent)
      VALUES (${name}, ${email}, ${phone ?? null}, ${message}, ${source_page ?? 'contact'}, false)
      RETURNING id
    `
    const leadId = rows[0].id;

    let emailSent = false;

    try {
      await notifyOwner({
        id: leadId,
        name,
        email,
        phone,
        message,
        source_page: source_page ?? "contact",
      });

      await sql`
        UPDATE leads
        SET email_sent = TRUE
        WHERE id = ${leadId}
      `;

      emailSent = true;
    } catch (emailError) {
      console.error("Owner notification failed:", emailError);
    }

    // Return 201 success
    return c.json({
      id: leadId,
      message: 'Thanks, we will contact you soon',
      email_sent: emailSent, }, 201)

  } catch (err) {
    console.error(err)
    return c.json({ error: 'Server error' }, 500)
  }
})
app.get('/api/leads', async (c) => {
  const token = c.req.header('x-admin-token')

  if (!token || token !== process.env.ADMIN_TOKEN) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  try {
    const rows = await sql`
      SELECT id, created_at, name, email, phone, message, source_page, email_sent
      FROM leads
      ORDER BY created_at DESC
    `

    return c.json({ leads: rows }, 200)
  } catch (err) {
    console.error(err)
    return c.json({ error: 'Server error' }, 500)
  }
})
app.post('/api/leads/:id/notify', async (c) => {
  const token = c.req.header('x-admin-token')

  if (!token || token !== process.env.ADMIN_TOKEN) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: 'Invalid lead ID' }, 400)
  }

  try {
    const rows = await sql`
      SELECT id, name, email, phone, message, source_page, email_sent
      FROM leads WHERE id = ${id}
    `

    if (rows.length === 0) {
      return c.json({ error: 'Lead not found' }, 404)
    }

    const lead = rows[0]

    if (lead.email_sent) {
      return c.json({ error: 'Email already sent' }, 409)
    }

    await notifyOwner(lead)

    await sql`
      UPDATE leads SET email_sent = TRUE WHERE id = ${id}
    `

    return c.json({ message: 'Email sent successfully' }, 200)
  } catch (err) {
    console.error(err)
    return c.json({ error: 'Email sending failed' }, 500)
  }
})

// 3. Serve website pages
app.use('/*', serveStatic({ root: './public' }))

serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log('Server running on http://localhost:3000')
})
