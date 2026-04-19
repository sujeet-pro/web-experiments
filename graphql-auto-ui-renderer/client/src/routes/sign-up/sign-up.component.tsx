import { Alert, Button } from 'antd'
import React, { FC } from 'react'
import { Link } from 'react-router-dom'
import Execution from '../../modules/introspection/execution/execution.component'

const SignUp: FC<{}> = () => {
  return (
    <div>
      <h2 className="display-flex justify-content-space-between">
        <span>Sign Up</span>
        <Link to="/login">
          <Button type="primary" ghost>
            Login
          </Button>
        </Link>
      </h2>
      <Execution name="signUp" renderTabs={false} />
      <Alert
        message="You Need to confirm your email after registration."
        type="info"
        className="margin-vertical"
      />
    </div>
  )
}

export default SignUp
