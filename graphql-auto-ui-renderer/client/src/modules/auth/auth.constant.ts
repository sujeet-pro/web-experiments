export enum UserRoles {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export const mapStringToUserRolesENUM = (role: string): UserRoles | null => {
  switch (role) {
    case 'USER':
      return UserRoles.USER
    case 'ADMIN':
      return UserRoles.ADMIN
    default:
      return null
  }
}
