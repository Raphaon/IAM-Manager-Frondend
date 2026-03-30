export const API_ENDPOINTS = {
  health: '/health',

  auth: {
    register: '/auth/register',
    login: '/auth/login',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
    me: '/auth/me'
  },

  users: {
    base: '/users',
    detail: (id: string) => `/users/${id}`,
    status: (id: string) => `/users/${id}/status`
  },

  nodes: {
    base: '/nodes',
    tree: '/nodes/tree',
    detail: (id: string) => `/nodes/${id}`
  },

  roles: {
    base: '/roles',
    permissions: (roleId: string) => `/roles/${roleId}/permissions`,
    addPermission: (roleId: string, permissionId: string) =>
      `/roles/${roleId}/permissions/${permissionId}`
  },

  resources: {
    base: '/resources'
  },

  permissions: {
    base: '/permissions'
  },

  memberships: {
    base: '/memberships',
    detail: (id: string) => `/memberships/${id}`,
    byUser: (userId: string) => `/memberships/user/${userId}`,
    byNode: (nodeId: string) => `/memberships/node/${nodeId}`
  },

  policies: {
    base: '/policies',
    detail: (id: string) => `/policies/${id}`
  },

  audit: {
    base: '/audit-logs'
  },

  iamDebug: {
    access: '/iam/debug-access'
  },

  test: {
    invoiceRead: (id: string) => `/test/invoice/${id}/read`
  }
} as const;