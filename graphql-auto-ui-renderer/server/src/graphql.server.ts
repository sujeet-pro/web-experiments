import { ApolloServer } from 'apollo-server-express'
import { buildSchema } from 'type-graphql'

import { AuthorResolver } from './modules/author/author.resolver'
import { BookResolver } from './modules/book/book.resolver'
import { GenreResolver } from './modules/genre/genre.resolver'
import { PublicationResolver } from './modules/publication/publication.resolver'
import { UserResolver } from './modules/user/user.resolver'

export async function getApolloServer() {
  const schema = await buildSchema({
    resolvers: [
      AuthorResolver,
      BookResolver,
      GenreResolver,
      PublicationResolver,
      UserResolver,
    ],
    scalarsMap: [],
    authChecker: ({ context: { req } }, roles) => {
      if (req.session?.userId) {
        return true
      }
      return false
    },
    dateScalarMode: 'isoDate',
    emitSchemaFile: '../schema.graphql',
  })

  const apolloServer = new ApolloServer({
    schema,
    context: ({ req }) => ({ req }),
  })
  return apolloServer
}
