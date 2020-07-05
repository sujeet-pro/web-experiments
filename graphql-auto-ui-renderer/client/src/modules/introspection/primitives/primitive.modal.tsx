import {
  GraphQLInputType,
  GraphQLNamedType,
  GraphQLOutputType,
  GraphQLType,
} from 'graphql'

export type PrimitiveSchemaProps = {
  label?: string
  type: GraphQLType
}

export type PrimitiveReadProps = PrimitiveSchemaProps & {
  value?: any
}

export type PrimitiveWriteProps = PrimitiveSchemaProps &
  PrimitiveReadProps & {
    changeKey: string | number
    onChange: (changeKey: string | number, value: any, isValid: boolean) => void
  }
