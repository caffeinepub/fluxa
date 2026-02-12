/**
 * Centralized query key factory for admin status queries.
 * Ensures consistent keying between queries and invalidations.
 */
export const adminStatusQueryKey = {
  all: ['adminStatus'] as const,
  byPrincipal: (principalId: string | undefined) => 
    principalId ? ['adminStatus', principalId] as const : ['adminStatus'] as const,
};
