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
import EnumWrite from './enum/enum-write.component'
import ListWrite from './list/list-write.component'
import ObjectWrite from './object/object-write.component'
import { PrimitiveWriteProps } from './primitive.modal'
import ScalarWrite from './scaler/scalar-write.component'

const PrimitiveWrite: FC<PrimitiveWriteProps> = ({
  type,
  label,
  value,
  changeKey,
  onChange,
}) => {
  const nullableType = getNullableType(type)
  if (isScalarType(nullableType)) {
    return (
      <ScalarWrite
        type={type}
        changeKey={changeKey}
        onChange={onChange}
        value={value || undefined}
        label={label}
      />
    )
  }
  if (isEnumType(nullableType)) {
    return (
      <EnumWrite
        type={type}
        changeKey={changeKey}
        onChange={onChange}
        value={value || undefined}
        label={label}
      />
    )
  }
  if (isObjectType(nullableType) || isInputObjectType(nullableType)) {
    return (
      <ObjectWrite
        type={type}
        changeKey={changeKey}
        onChange={onChange}
        value={value || {}}
        label={label}
      />
    )
  }
  if (isListType(nullableType)) {
    return (
      <ListWrite
        type={type}
        changeKey={changeKey}
        onChange={onChange}
        value={value || []}
        label={label}
      />
    )
  }
  return <Alert message={`This is not supported`} type="warning" />
}

export default PrimitiveWrite
