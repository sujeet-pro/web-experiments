import { GraphQLScalarType, Kind } from 'graphql'

export const TextScalar = new GraphQLScalarType({
  name: 'Text',
  description: 'Multi line string',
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
