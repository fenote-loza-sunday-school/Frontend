/**
 * Query-key factory helper. Every feature exports one factory so invalidation
 * is precise: `queryClient.invalidateQueries({ queryKey: studentKeys.lists() })`.
 */
export function createQueryKeys<const F extends string>(feature: F) {
  return {
    all: [feature] as const,
    lists: () => [feature, "list"] as const,
    list: <P extends object>(params: P) => [feature, "list", params] as const,
    details: () => [feature, "detail"] as const,
    detail: (id: string) => [feature, "detail", id] as const,
  };
}
