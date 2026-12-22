import { DataError } from "@/components/data-state";
import { View } from "@/tw";

import type { ErrorBoundaryProps } from "expo-router";

export function RouteError({ error, retry }: ErrorBoundaryProps) {
  return (
    <View className="flex-1 bg-bg">
      <DataError message={error.message} onRetry={() => void retry()} />
    </View>
  );
}
