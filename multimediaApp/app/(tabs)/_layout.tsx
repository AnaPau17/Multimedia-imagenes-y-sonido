import * as Sentry from "@sentry/react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";

Sentry.init({
  dsn: 'https://ec6ad417e4d2dac8bdbaa06bd335e5ee@o4510354942656512.ingest.de.sentry.io/4510354945605712',
  tracesSampleRate: 1.0,
});

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
