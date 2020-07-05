import { gql, useMutation } from '@apollo/client'
import { GraphQLField } from 'graphql'
import React, { FC } from 'react'

import ExecutionRenderer from './execution-renderer.component'
import { generateExecutionBody } from '../execution.utility'

const ExecuteQuery: FC<{
  field: GraphQLField<any, any>
  renderTabs: boolean
  depth: number
}> = ({ field, renderTabs, depth }) => {
  const queryBody = generateExecutionBody('mutation', field, depth)
  const query = gql(queryBody)
  const [execute, { loading, data, error, called }] = useMutation(query)
  return (
    <ExecutionRenderer
      method="mutation"
      data={data}
      loading={loading}
      called={called}
      error={error}
      field={field}
      execute={execute}
      queryBody={queryBody}
      geekMode={renderTabs}
    />
  )
}

export default ExecuteQuery
