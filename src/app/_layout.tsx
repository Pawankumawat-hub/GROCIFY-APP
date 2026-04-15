import { ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import * as Sentry from '@sentry/react-native';
import { Stack } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';
import "../../global.css";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}


Sentry.init({
  dsn: 'https://b719ea0055d1594a32a3095791427423@o4511222380429312.ingest.de.sentry.io/4511222402842704',

  

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

 
});
export default Sentry.wrap( function RootLayout () {
  const colorScheme = useColorScheme()
  
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ThemeProvider value={colorScheme=='dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{headerShown:false}} />
      </ThemeProvider>
    </ClerkProvider>
  )
  
});

