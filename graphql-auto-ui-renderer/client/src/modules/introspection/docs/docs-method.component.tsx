import { Alert } from 'antd'
import { GraphQLField } from 'graphql'
import React, { FC } from 'react'
import { DocsTabEnum } from './docs.constants'

export type DocsMethodsProps = {
  field: GraphQLField<any, any>
  tab: DocsTabEnum
}

const DocsMethod: FC<DocsMethodsProps> = ({ field, tab }) => {
  return (
    <>
      {field.isDeprecated ? (
        <Alert
          message="Deprecated!"
          description={field.deprecationReason}
          type="warning"
        />
      ) : null}
      <h4>Returns</h4>
      <p>{field.type.toString()}</p>
      {field.args?.length ? (
        <>
          <h4>Arguments ({field.args.length})</h4>
          {field.args.map((arg) => (
            <div key={arg.name}>
              {arg.name}
              {arg.defaultValue !== undefined
                ? `(default = ${arg.defaultValue})`
                : null}
              : {arg.type.toString()}
            </div>
          ))}
        </>
      ) : null}
    </>
  )
}

export default DocsMethod
