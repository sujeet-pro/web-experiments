import { Button, Menu, Space } from 'antd'
import { CodeOutlined } from '@ant-design/icons'
import React, { FC, useContext } from 'react'
import { Link } from 'react-router-dom'
import IntrospectionContext from '../../introspection.context'
import { EntityMethodMapper } from '../../introspection.types'
import { parseLabelString } from '../label/label.component'

type ExecutorMapperKeys = (keyof EntityMethodMapper)[]
export type ExecutorLinkProps = {
  type: string
  linkType: 'all' | ExecutorMapperKeys
  entityId?: string
  className?: string
  heading?: JSX.Element
  renderMode?: 'button' | 'menu'
}
const withId: ExecutorMapperKeys = ['findById', 'deleteById', 'updateById']
const { Item } = Menu
const ExecutorLink: FC<ExecutorLinkProps> = ({
  type,
  linkType,
  className,
  heading,
  renderMode,
  entityId,
}) => {
  const { methodMapper } = useContext(IntrospectionContext)
  const mapper = methodMapper[type]
  if (!mapper) return null
  const keys: ExecutorMapperKeys = []
  for (let key in mapper) {
    if (key === 'name') continue
    if (
      linkType === 'all' ||
      linkType.includes(key as keyof EntityMethodMapper)
    ) {
      keys.push(key as keyof EntityMethodMapper)
    }
  }
  if (keys.length === 0) return null
  if (renderMode === 'menu') {
    return (
      <Menu>
        {keys.map((key) => (
          <Item key={key} icon={<CodeOutlined />}>
            <Link
              to={{
                pathname: `/query/${mapper[key]}`,
                search:
                  entityId && withId.includes(key)
                    ? `?id=${entityId}`
                    : undefined,
              }}
              key={key}
            >
              {parseLabelString(key)}
            </Link>
          </Item>
        ))}
      </Menu>
    )
  }
  return (
    <>
      {heading}
      <Space className={className}>
        {keys.map((key) => (
          <Link to={`/query/${mapper[key]}`} key={key}>
            <Button type="primary" ghost>
              {parseLabelString(key)}
            </Button>
          </Link>
        ))}
      </Space>
    </>
  )
}

export default ExecutorLink
