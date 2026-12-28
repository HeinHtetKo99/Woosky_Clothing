import { useCallback, useState } from "react";

export function useRefreshByUser(refetch: () => void) {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  return { refreshing, onRefresh };
}
