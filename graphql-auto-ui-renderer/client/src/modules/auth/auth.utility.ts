import { UserRoles, mapStringToUserRolesENUM } from './auth.constant'

export const getUserRoles = (roles: string[]): UserRoles[] => {
  if (!Array.isArray(roles)) return []
  const userRoles: UserRoles[] = []
  roles.forEach((role) => {
    const userRole = mapStringToUserRolesENUM(role)
    if (userRole) {
      userRoles.push(userRole)
    }
  })
  return userRoles
}
