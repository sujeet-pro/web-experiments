import { Alert } from 'antd'
import {
  getNullableType,
  isEnumType,
  isInputObjectType,
  isListType,
  isObjectType,
  isScalarType,
} from 'graphql'
import React, { FC } from 'react'
import EnumRead from './enum/enum-read.component'
import ListRead from './list/list-read.component'
import ObjectRead from './object/object-read.component'
import { PrimitiveReadProps } from './primitive.modal'
import ScalarRead from './scaler/scalar-read.component'

const PrimitiveRead: FC<PrimitiveReadProps> = ({ type, label, value }) => {
  const nullable = getNullableType(type)
  if (isEnumType(nullable)) {
    return <EnumRead type={type} label={label} value={value} />
  }
  if (isScalarType(nullable)) {
    return <ScalarRead type={type} label={label} value={value} />
  }
  if (isListType(nullable)) {
    return <ListRead type={type} label={label} value={value} />
  }
  if (isObjectType(nullable) || isInputObjectType(nullable)) {
    return <ObjectRead type={type} label={label} value={value} />
  }
  return <Alert message={`This is not supported`} type="warning" />
}

export default PrimitiveRead
