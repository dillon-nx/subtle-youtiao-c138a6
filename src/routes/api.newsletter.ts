import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'

export const Route = createFileRoute('/api/newsletter')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const corsHeaders = {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        }

        let email: string | undefined
        try {
          const body = await request.json()
          email = body?.email
        } catch {
          return Response.json({ error: 'Invalid request body' }, { status: 400, headers: corsHeaders })
        }

        if (!email || typeof email !== 'string' || !email.includes('@')) {
          return Response.json({ error: 'Valid email is required' }, { status: 400, headers: corsHeaders })
        }

        const normalised = email.trim().toLowerCase()

        try {
          const store = getStore({ name: 'newsletter', consistency: 'strong' })

          // Avoid duplicate entries
          const existing = await store.get(`subscriber:${normalised}`)
          if (existing !== null) {
            return Response.json({ message: 'Already subscribed' }, { headers: corsHeaders })
          }

          // Store the subscriber
          await store.set(`subscriber:${normalised}`, new Date().toISOString())

          // Increment counter
          const current = await store.get('count', { type: 'text' })
          const next = (parseInt(current ?? '0', 10) + 1).toString()
          await store.set('count', next)

          return Response.json({ success: true }, { headers: corsHeaders })
        } catch (err) {
          console.error('Newsletter subscribe error:', err)
          return Response.json({ error: 'Internal server error' }, { status: 500, headers: corsHeaders })
        }
      },

      OPTIONS: async () =>
        new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        }),
    },
  },
})
