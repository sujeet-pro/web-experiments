import {
  getNullableType,
  GraphQLField,
  GraphQLInputObjectType,
  GraphQLObjectType,
  isEnumType,
  isListType,
  isObjectType,
  isScalarType,
} from 'graphql'

type Field = GraphQLField<any, any>
export const segregateObjectFields = (
  type: GraphQLObjectType<any, any> | GraphQLInputObjectType,
) => {
  const scalers: Field[] = []
  const enums: Field[] = []
  const arrays: Field[] = []
  const objects: Field[] = []
  Object.values(type.getFields()).forEach((field) => {
    const nullableField = getNullableType(field.type)
    if (isScalarType(nullableField)) {
      scalers.push(field)
    } else if (isEnumType(nullableField)) {
      enums.push(field)
    } else if (isListType(nullableField)) {
      arrays.push(field)
    } else if (isObjectType(nullableField)) {
      objects.push(field)
    }
  })
  return {
    columnRenders: [...scalers, ...enums],
    rowRenders: [...objects, ...arrays],
  }
}
