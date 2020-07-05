import { Alert, Select } from 'antd'
import { getNullableType, isEnumType, isNullableType } from 'graphql'
import React, { FC, useEffect, useState } from 'react'
import { PrimitiveWriteProps } from '../primitive.modal'
import Label from '../../common/label/label.component'

import styles from './enum.module.scss'

const EnumWrite: FC<PrimitiveWriteProps> = ({
  type,
  label,
  changeKey,
  onChange,
  value,
}) => {
  const receivedValue = (value ? value : undefined) as undefined | string
  const [enumValue, setEnumValue] = useState(receivedValue)
  const nullableType = getNullableType(type)
  const isNullable = isNullableType(type)

  useEffect(() => {
    if (enumValue !== receivedValue) {
      onChange(changeKey, enumValue, isNullable || !!enumValue)
    }
  }, [onChange, changeKey, enumValue, isNullable, receivedValue])

  if (isEnumType(nullableType)) {
    return (
      <div>
        {label ? <Label label={label} type={type} /> : null}
        <Select
          showSearch
          className={styles.select}
          placeholder={`Select ${nullableType?.name}`}
          defaultValue={enumValue}
          value={enumValue}
          onChange={setEnumValue}
        >
          {nullableType.getValues().map((entry) => (
            <Select.Option value={entry.value} key={entry.value}>
              {entry.name}
            </Select.Option>
          ))}
        </Select>
      </div>
    )
  }
  return (
    <Alert message={`${type.toString()} is not of enum type`} type="error" />
  )
}

export default EnumWrite
