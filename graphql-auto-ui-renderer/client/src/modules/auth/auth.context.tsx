import { useMutation, useQuery } from '@apollo/client'
import React, {
  createContext,
  FC,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import FullScreenLoader from '../../components/full-screen-loader/full-screen-loader.component'
import { UserRoles } from './auth.constant'
import { UserModel } from '../../models/user.model'
import { MUTATION_logout, MUTATION_signIn, QUERY_me } from './auth.query'
import { getUserRoles } from './auth.utility'

export type AuthContextValue = {
  isAuthenticated: boolean
  roles: Set<UserRoles>
  user?: UserModel
  login: (userName: string, password: string) => Promise<boolean>
  logout: () => Promise<boolean>
}

const defaultAuthContextValue: AuthContextValue = {
  isAuthenticated: false,
  roles: new Set(),
  login: () => Promise.resolve(false),
  logout: () => Promise.resolve(false),
}

const AuthContext = createContext(defaultAuthContextValue)

export const AuthContextProvider: FC<{}> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [roles, setRoles] = useState<Set<UserRoles>>(new Set())
  const [user, setUser] = useState<UserModel | undefined>(undefined)
  const {
    data: meData,
    error: meError,
    loading: meLoading,
    refetch: meRefetch,
  } = useQuery<{
    me: UserModel | null
  }>(QUERY_me)
  const [loginMutation, { loading: signInLoading }] = useMutation<{
    signIn?: Partial<UserModel>
  }>(MUTATION_signIn)
  const [logoutMutation] = useMutation<{ logout?: boolean }>(MUTATION_logout)
  const setUserDetails = useCallback((me?: UserModel) => {
    setIsAuthenticated(!!me)
    setUser(me)
    setRoles(me ? new Set(getUserRoles(me.roles)) : new Set())
  }, [])
  const login = useCallback(
    async (userName: string, password: string) => {
      const res = await loginMutation({
        variables: {
          userName,
          password,
        },
      })
      if (res.data?.signIn) {
        const meRes = await meRefetch()
        setUserDetails(meRes.data?.me || undefined)
        return true
      }
      return false
    },
    [loginMutation, meRefetch, setUserDetails],
  )
  const logout = useCallback(async () => {
    const res = await logoutMutation()
    if (res.data?.logout) {
      setUserDetails()
    }

    return !!res.data?.logout
  }, [logoutMutation, setUserDetails])

  const me = meData?.me
  useEffect(() => {
    if (me?.id) {
      setUserDetails(me)
    }
  }, [me, meError, setUserDetails])

  const contextValue: AuthContextValue = useMemo(
    () => ({
      isAuthenticated,
      roles,
      user,
      login,
      logout,
    }),
    [isAuthenticated, roles, user, login, logout],
  )
  return (
    <AuthContext.Provider value={contextValue}>
      {meLoading || signInLoading ? (
        <FullScreenLoader title="Checking Authentication" />
      ) : null}
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
