import { gql, useMutation } from '@apollo/client'
import { Alert, Button, Space } from 'antd'
import React, { FC, useEffect } from 'react'
import { Link, useRouteMatch } from 'react-router-dom'
import FullScreenLoader from '../../components/full-screen-loader/full-screen-loader.component'

const mutationQuery = gql`
  mutation confirmEmail($token: String!) {
    confirmEmail(token: $token)
  }
`

const ConfirmUser: FC<{}> = () => {
  const { params } = useRouteMatch<{ id: string }>()
  const [execute, { loading, called, data }] = useMutation<{
    confirmEmail: Boolean
  }>(mutationQuery)
  useEffect(() => {
    if (params.id) {
      execute({ variables: { token: params.id } })
    }
  }, [execute, params.id])
  if (!params.id) {
    return <Alert className="margin" message="Id is not passed" type="error" />
  }
  if (!called) {
    return (
      <Alert
        className="margin"
        message="Confirmation not yet initiated"
        type="error"
      />
    )
  }
  if (loading) {
    return <FullScreenLoader />
  }
  if (called && !data?.confirmEmail) {
    return (
      <Alert
        className="margin"
        message="User Not Confirmed"
        description="Please check the ID & make sure its not expired or your Email is not confirmed already."
        type="warning"
      />
    )
  }
  if (called && data && data.confirmEmail) {
    return (
      <Space direction="vertical" size="large" className="margin">
        <Alert
          message="User Confirmed"
          description="Please Login Now"
          type="success"
          className="margin"
        />
        <Link to="/login">
          <Button type="primary">Login</Button>
        </Link>
      </Space>
    )
  }
  return (
    <Alert className="margin" message="Something went wrong" type="error" />
  )
}

export default ConfirmUser
