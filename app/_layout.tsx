import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
          name="index"
          options={{ headerShown: false }}
       />
      <Stack.Screen
          name="introduction" // New route for the Introduction screen
          options={{ headerShown: false }}
       />
      <Stack.Screen
          name="locationSelection" // New route for the LocationSelection screen
          options={{ headerShown: false }}
       />
      <Stack.Screen
          name="registration" // New route for the Registration screen
          options={{ headerShown: false }}
       />
       <Stack.Screen
          name="profile" // New route for the Registration screen
          options={{ headerShown: false }}
       />
     </Stack>
  );
}
