import { Tooltip } from 'antd'
import { GraphQLType, isNullableType } from 'graphql'
import React, { FC, useMemo } from 'react'
import styles from './label.module.scss'

export type LabelProps = {
  label: string
  type?: GraphQLType
}
const regex = /([A-Z]+)/g
export const parseLabelString = (label: string): string =>
  label[0].toUpperCase() + label.slice(1).replace(regex, ' $1')

const Label: FC<LabelProps> = ({ label, type }) => {
  const [isNullable, typeString] = useMemo(() => {
    if (type) {
      return [isNullableType(type), `: ${type.toString()}`]
    } else {
      return [true, '']
    }
  }, [type])

  if (type) {
    return (
      <Tooltip title={`${label} ${typeString}`} placement="topLeft">
        <span
          className={`${styles.label} ${isNullable ? '' : styles.required}`}
        >
          {parseLabelString(label)}
        </span>
      </Tooltip>
    )
  }
  return <span className={styles.label}>{parseLabelString(label)}</span>
}

export default Label
