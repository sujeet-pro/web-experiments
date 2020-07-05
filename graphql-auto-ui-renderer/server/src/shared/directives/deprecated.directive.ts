import {
  DirectiveLocation,
  GraphQLDirective,
  GraphQLEnumValue,
  GraphQLField,
} from 'graphql'

const { SchemaDirectiveVisitor } = require('apollo-server')

class DeprecatedDirective extends SchemaDirectiveVisitor {
  static getDirectiveDeclaration() {
    return new GraphQLDirective({
      name: 'deprecated',
      locations: [DirectiveLocation.ENUM, DirectiveLocation.FIELD_DEFINITION],
    })
  }
  public visitFieldDefinition(field: GraphQLField<any, any>) {
    field.isDeprecated = true
    field.deprecationReason = this.args.reason
  }

  public visitEnumValue(value: GraphQLEnumValue) {
    value.isDeprecated = true
    value.deprecationReason = this.args.reason
  }
}

export default DeprecatedDirective
