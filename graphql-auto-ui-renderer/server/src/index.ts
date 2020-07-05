import 'reflect-metadata'
import Express from 'express'
import session from 'express-session'
import connectRedis from 'connect-redis'
import { createConnection } from 'typeorm'
import { getApolloServer } from './graphql.server'
import { redis } from './redis'

async function main() {
  await createConnection()

  const app = Express()
  const RedisStore = connectRedis(session)
  const apolloServer = await getApolloServer()

  app.use(
    session({
      store: new RedisStore({ client: redis }),
      name: 'qId',
      secret: 'SESSION_SECRET',
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60, // 60 min
      },
    }),
  )

  apolloServer.applyMiddleware({ app })

  app.listen(4000, () => {
    console.log('Server has started! at http://localhost:4000/graphql')
  })
}

main()
