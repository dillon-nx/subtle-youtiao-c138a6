import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'

export const Route = createFileRoute('/api/newsletter-count')({
  server: {
    handlers: {
      GET: async () => {
        const corsHeaders = {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        }

        try {
          const store = getStore({ name: 'newsletter', consistency: 'strong' })
          const count = await store.get('count', { type: 'text' })
          return Response.json({ count: parseInt(count ?? '0', 10) }, { headers: corsHeaders })
        } catch (err) {
          console.error('Newsletter count error:', err)
          return Response.json({ count: 0 }, { headers: corsHeaders })
        }
      },

      OPTIONS: async () =>
        new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        }),
    },
  },
})
