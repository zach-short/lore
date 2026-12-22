import { router } from "expo-router";

export function dismissOrHome(): void {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace("/");
  }
}
