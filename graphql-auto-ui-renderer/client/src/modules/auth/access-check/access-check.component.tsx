import { Result } from 'antd'
import React, { FC, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { UserRoles } from '../auth.constant'
import AuthContext from '../auth.context'

export type AccessCheckProps = {
  roles?: UserRoles[]
  isPublic?: boolean
}

const AccessCheck: FC<AccessCheckProps> = ({ roles, isPublic, children }) => {
  const { isAuthenticated, roles: userRoles } = useContext(AuthContext)
  const location = useLocation()

  if (isPublic) {
    return <>{children}</>
  }
  if (!isAuthenticated) {
    const subTitle = `Please login to view this page: ${location.pathname}`
    return (
      <Result
        status="403"
        title="Not Authenticated"
        subTitle={subTitle}
        extra={<Link to="/login">Visit Login Page</Link>}
      />
    )
  }
  if (
    !Array.isArray(roles) ||
    roles.length === 0 ||
    roles.some((role) => userRoles.has(role))
  ) {
    return <>{children}</>
  }
  const subTitle = `You don't have sufficient permissions to view this page: ${location.pathname}`
  return <Result status="403" title="Not Authorized" subTitle={subTitle} />
}

AccessCheck.defaultProps = {
  roles: [],
  isPublic: false,
}

export default AccessCheck
