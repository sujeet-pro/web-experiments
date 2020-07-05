import { Button, Col, Input, notification, Row, Space, Typography } from 'antd'
import { Link, Redirect } from 'react-router-dom'
import React, {
  ChangeEvent,
  FC,
  useCallback,
  useContext,
  useState,
} from 'react'
import { gutter } from '../../constants/antd-defaults.constants'
import AuthContext from '../../modules/auth/auth.context'

import styles from './login.module.scss'

const Login: FC<{}> = () => {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login, isAuthenticated } = useContext(AuthContext)

  const loginNow = useCallback(async () => {
    if (userName && password) {
      setIsLoading(true)
      const isSuccessful = await login(userName, password)
      if (isSuccessful) {
        notification.success({
          message: 'Login Successful',
          description: 'You will be automatically redirected to Default Page',
        })
      } else {
        notification.error({
          message: 'Login attempt failed!',
          description:
            'Your emailId/password is wrong Or you have not confirmed your email Id',
        })
      }
      setIsLoading(false)
    }
  }, [userName, password, login])
  const onUserNameChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setUserName(e.target.value)
  }, [])
  const onPasswordChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }, [])
  const easyFill = useCallback(() => {
    setUserName('test1@user.com')
    setPassword('passw0rd')
  }, [])
  if (isAuthenticated) return <Redirect to="/docs" />
  return (
    <section className={styles.container}>
      <Typography.Title>Login</Typography.Title>
      <Row gutter={gutter} align="middle">
        <Col xs={24} sm={6} className={styles.label}>
          User Name
        </Col>
        <Col flex="auto">
          <Input
            placeholder="Enter your username"
            onChange={onUserNameChange}
            value={userName}
          />
        </Col>
      </Row>
      <Row gutter={gutter} align="middle">
        <Col xs={24} sm={6} className={styles.label}>
          Password
        </Col>
        <Col flex="auto">
          <Input.Password
            placeholder="Enter your password."
            onChange={onPasswordChange}
            value={password}
          />
        </Col>
      </Row>
      <div>
        <Space size="large">
          <Button
            onClick={loginNow}
            loading={isLoading}
            disabled={isLoading || !userName || !password}
            type="primary"
            shape="round"
          >
            Login
          </Button>
          <Link to="/sign-up?tab=Renderer">
            <Button type="primary" ghost>
              Sign up
            </Button>
          </Link>
        </Space>
      </div>

      <Row>
        <Button type="dashed" shape="round" onClick={easyFill}>
          Easy fill (for dev only)
        </Button>
      </Row>
    </section>
  )
}

export default Login
