import React, { FC } from 'react'
import { useParams } from 'react-router-dom'
import Execution from '../../modules/introspection/execution/execution.component'

const Query: FC<{}> = () => {
  const params = useParams<{ query: string }>()
  return <Execution name={params.query} renderTabs={true} />
}

export default Query
