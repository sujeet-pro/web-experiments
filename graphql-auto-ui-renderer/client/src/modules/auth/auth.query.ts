import { gql } from '@apollo/client'

export const MUTATION_signIn = gql`
  mutation signIn($userName: String!, $password: String!) {
    signIn(password: $password, email: $userName) {
      id
      name
      roles
    }
  }
`

export const QUERY_me = gql`
  query me {
    me {
      id
      name
      email
      roles
    }
  }
`

export const MUTATION_logout = gql`
  mutation logout {
    logout
  }
`
