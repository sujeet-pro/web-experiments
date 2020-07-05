import { GraphQLScalarType, Kind } from 'graphql'

export const PasswordScalar = new GraphQLScalarType({
  name: 'Password',
  description: 'Password/Secret',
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
