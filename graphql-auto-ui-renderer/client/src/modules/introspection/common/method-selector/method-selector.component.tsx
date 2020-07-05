import { Select } from 'antd'
import React, { FC, useCallback, useContext } from 'react'
import { useHistory } from 'react-router-dom'
import IntrospectionContext from '../../introspection.context'
import { getAllMethods } from '../../introspection.utility'
import { parseLabelString } from '../label/label.component'

const { Option } = Select
const MethodSelector: FC<{}> = () => {
  const { schema } = useContext(IntrospectionContext)
  const history = useHistory()
  const onSelect = useCallback(
    (value) => {
      history.push({
        pathname: `/query/${value}`,
      })
    },
    [history],
  )
  if (!schema) return null
  const methods = getAllMethods(schema)
  return (
    <Select showSearch onSelect={onSelect} style={{ width: 200 }}>
      {methods.map((u) => (
        <Option value={u.name} key={u.name}>
          {parseLabelString(u.name)}
        </Option>
      ))}
    </Select>
  )
}

export default MethodSelector
