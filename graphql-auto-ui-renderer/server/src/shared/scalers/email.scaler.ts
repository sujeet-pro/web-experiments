import { GraphQLScalarType, Kind } from 'graphql'

export const EmailScalar = new GraphQLScalarType({
  name: 'Email',
  description: 'Email address',
  parseValue(value: string) {
    return value
  },
  serialize(value: string) {
    return value
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) {
      return ast.value
    }
    return null
  },
})
