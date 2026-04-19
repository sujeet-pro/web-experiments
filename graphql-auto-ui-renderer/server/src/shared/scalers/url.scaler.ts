import { GraphQLScalarType, Kind } from 'graphql'

export const URLScalar = new GraphQLScalarType({
  name: 'URL',
  description: 'Fully Qualified Domain name based URL',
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
