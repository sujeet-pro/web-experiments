import React, { FC } from 'react'
import { PrimitiveReadProps } from '../primitive.modal'
import Label from '../../common/label/label.component'

const EnumRead: FC<PrimitiveReadProps> = ({ type, value, label }) => {
  return (
    <div>
      {label ? <Label label={label} type={type} /> : null}
      <span>{value}</span>
    </div>
  )
}

export default EnumRead
