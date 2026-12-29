export const protectedRoutes = [
  {
    path: '/tickets',
    label: 'Tickets',
    roles: ['user', 'agent', 'admin'],
  },
  {
    path: '/dashboard',
    label: 'Dashboard',
    roles: ['agent', 'admin'],
  },
  {
    path: '/admin/users',
    label: 'Users and roles',
    roles: ['admin'],
  },
]
