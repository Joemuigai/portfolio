import { QueryClient, type QueryClientConfig } from '@tanstack/vue-query'
import { logger } from './logger'

/**
 * Default query client options
 */
const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      /**
       * Time in ms before data is considered stale
       * Default: 5 minutes
       */
      staleTime: 1000 * 60 * 5,

      /**
       * Time in ms to keep unused data in cache
       * Default: 30 minutes
       */
      gcTime: 1000 * 60 * 30,

      /**
       * Retry failed queries up to 3 times
       */
      retry: 3,

      /**
       * Don't refetch on window focus in development
       */
      refetchOnWindowFocus: import.meta.env.PROD,

      /**
       * Refetch on reconnect
       */
      refetchOnReconnect: true,
    },
    mutations: {
      /**
       * Retry failed mutations once
       */
      retry: 1,

      /**
       * Global error handler for mutations
       */
      onError: (error: Error) => {
        logger.error('Mutation error', { error: error.message })
      },
    },
  },
}

/**
 * Create and export the query client instance
 */
export const queryClient = new QueryClient(queryClientConfig)

/**
 * Helper to invalidate queries by key
 */
export function invalidateQueries(queryKey: string[]) {
  return queryClient.invalidateQueries({ queryKey })
}

/**
 * Helper to prefetch queries
 */
export async function prefetchQuery<T>(
  queryKey: string[],
  queryFn: () => Promise<T>,
) {
  return queryClient.prefetchQuery({ queryKey, queryFn })
}
