import { useInternetIdentity } from './useInternetIdentity';
import { useActor } from './useActor';
import { useQuery } from '@tanstack/react-query';
import { adminStatusQueryKey } from './auth/adminStatusQueryKey';

export function useAuth() {
  const { identity, loginStatus } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();
  const principalId = identity?.getPrincipal().toString();

  const { data: isAdmin, isLoading: isAdminLoading } = useQuery({
    queryKey: adminStatusQueryKey.byPrincipal(principalId),
    queryFn: async () => {
      if (!actor || !isAuthenticated) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && isAuthenticated && !actorFetching,
    retry: false,
    staleTime: 0, // Always refetch on mount to ensure fresh admin status
  });

  return {
    isAuthenticated,
    isAdmin: isAdmin ?? false,
    isLoading: loginStatus === 'initializing' || actorFetching || (isAuthenticated && isAdminLoading),
    identity,
  };
}
