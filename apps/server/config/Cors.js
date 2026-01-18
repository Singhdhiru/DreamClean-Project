import cors from 'cors'

// Support both CORS_ORIGINS (plural) and CORS_ORIGIN (singular) for backward compatibility
const corsOriginsEnv = process.env.CORS_ORIGINS || process.env.CORS_ORIGIN || ''

const allowedOrigins = corsOriginsEnv
   ? corsOriginsEnv
      .split(',')
      .map((o) => o.trim().toLowerCase().replace(/\/$/, ''))
      .filter((o) => o.length > 0)
   : ['https://dreamcleanindia.com', 'https://dreamclean-project.onrender.com']

// Log allowed origins in production for debugging (remove sensitive info in real production)
if (process.env.NODE_ENV === 'production' && allowedOrigins.length > 0) {
   console.log(`✅ CORS: Allowing origins: ${allowedOrigins.join(', ')}`)
}

export const corsOptions = {
   origin: (origin, callback) => {
      // Allow server-to-server, Postman, mobile apps (no origin header)
      if (!origin) return callback(null, true)

      if (allowedOrigins.length === 0) {
         // If no origins configured, allow all (for development)
         return callback(null, true)
      }

      // Normalize origin for comparison (lowercase, remove trailing slash)
      const normalizedOrigin = origin.toLowerCase().replace(/\/$/, '')

      if (allowedOrigins.includes(normalizedOrigin)) {
         callback(null, true)
      } else {
         console.error(
            `❌ CORS blocked: ${origin} (normalized: ${normalizedOrigin})`
         )
         console.error(`   Allowed origins: ${allowedOrigins.join(', ')}`)
         callback(new Error(`CORS blocked for origin: ${origin}`))
      }
   },
   methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
   allowedHeaders: ['Content-Type', 'Authorization'],
   credentials: true, // ONLY if using cookies
}
