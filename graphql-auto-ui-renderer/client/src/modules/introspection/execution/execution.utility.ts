import {
  getNamedType,
  GraphQLArgument,
  GraphQLField,
  GraphQLOutputType,
  isEnumType,
  isObjectType,
  isScalarType,
} from 'graphql'

export const getOutputFields = (
  type: GraphQLOutputType,
  depth = 2,
  fieldKey?: string,
  maxDepth = depth,
): string => {
  const namedType = getNamedType(type)
  const space = '  '.repeat(maxDepth - depth) + ' '.repeat(4)
  if (isScalarType(namedType) || isEnumType(namedType)) {
    return `\n${space}${fieldKey}` || ''
  }
  if (isObjectType(namedType)) {
    let str = ''
    Object.values(namedType.getFields()).forEach((field) => {
      if (depth > 0) {
        str += getOutputFields(field.type, depth - 1, field.name, maxDepth)
      }
    })
    return str ? `\n${space}${fieldKey || ''} {${space} ${str} \n${space}}` : ''
  }
  return ''
}

const getArgsTypeMap = (args: GraphQLArgument[], prefix: string): string => {
  const argTypeMap = args
    .map((arg) => `$${arg.name}: ${arg.type.toString()}`)
    .join(', ')
  return argTypeMap ? `${prefix}(${argTypeMap})` : prefix
}
const getArgsNameMap = (args: GraphQLArgument[], prefix: string): string => {
  const argNameMapStr = args
    .map((arg) => `${arg.name}: $${arg.name}`)
    .join(', ')
  return argNameMapStr ? `${prefix}(${argNameMapStr})` : prefix
}

export const generateExecutionBody = (
  methodType: 'query' | 'mutation',
  methodField: GraphQLField<any, any>,
  depth = 2,
): string => {
  const prefix = `${methodType} ${methodField.name}`
  const methodWrapper = getArgsTypeMap(methodField.args, prefix)
  const methodNameWrapper = getArgsNameMap(methodField.args, methodField.name)
  const outputFieldWithArgsNameMap = getOutputFields(
    methodField.type,
    depth > 0 ? depth : 2,
    methodNameWrapper,
  )
  return `
  ${methodWrapper} { ${outputFieldWithArgsNameMap}
  }
  `
}
