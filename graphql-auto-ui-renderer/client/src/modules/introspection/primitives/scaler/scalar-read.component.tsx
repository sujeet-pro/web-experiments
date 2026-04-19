import { Alert, Input, Switch } from 'antd'
import { getNullableType, GraphQLScalarType, isScalarType } from 'graphql'
import moment from 'moment'
import React, { FC } from 'react'
import { PrimitiveReadProps } from '../primitive.modal'
import Label from '../../common/label/label.component'
import { ScalarType } from './scalar.constants'

const { TextArea } = Input
const ScalarValueReader: FC<{ value: any; type: GraphQLScalarType }> = ({
  type,
  value,
}) => {
  switch (type.name) {
    case ScalarType.Boolean:
      return <Switch defaultChecked={false} checked={Boolean(value)} disabled />
    case ScalarType.DateTime:
      return value ? (
        <span>{moment(value as string).format('LLLL')}</span>
      ) : (
        <span>No Date Information</span>
      )
    case ScalarType.Email:
      return (
        <a href={`mailTo: ${value}`} target="_blank" rel="noopener noreferrer">
          {value}
        </a>
      )
    case ScalarType.Float:
    case ScalarType.ID:
    case ScalarType.Int:
    case ScalarType.String:
      return <span>{value}</span>
    case ScalarType.URL:
      return (
        <a href={value} target="_blank" rel="noopener noreferrer">
          {value}
        </a>
      )
    case ScalarType.Password:
      return <Input.Password value={value} readOnly />
    case ScalarType.Text:
      return <TextArea autoSize value={value as string} readOnly />
    default:
      return (
        <Alert
          message={`Invalid scalar Type Provided: ${type.name}`}
          type="error"
        />
      )
  }
}
const ScalarRead: FC<PrimitiveReadProps> = ({ label, value, type }) => {
  const nullableType = getNullableType(type)
  if (!isScalarType(nullableType)) {
    return (
      <Alert
        message={`${type.toString()} is not of scalar type`}
        type="error"
      />
    )
  }
  return (
    <div>
      {label ? <Label label={label} type={type} /> : null}
      <ScalarValueReader type={nullableType} value={value} />
    </div>
  )
}

export default ScalarRead
