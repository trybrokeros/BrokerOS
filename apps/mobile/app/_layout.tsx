import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import '@/global.css';
import * as TaskManager from 'expo-task-manager';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { authClient } from '../lib/auth-client';
import Toast from 'react-native-toast-message';
import { toastConfig } from '../components/ui/ToastConfig';

const BACKGROUND_NOTIFICATION_TASK = 'BACKGROUND-NOTIFICATION-TASK';

TaskManager.defineTask(BACKGROUND_NOTIFICATION_TASK, async ({ data, error }) => {
  if (error) {
    console.error('Background notification error:', error);
    return;
  }
  if (data) {
    const notification = (data as any).notification;
    const payload = notification?.request?.content?.data || notification?.data;
    if (payload?.type === 'DAILY_PROGRESS' && payload?.progressString) {
      Notifications.scheduleNotificationAsync({
        identifier: 'daily_progress_tracker',
        content: {
          title: "Today's Progress",
          body: payload.progressString,
          sticky: true,
          autoDismiss: false,
          sound: false,
          // @ts-ignore
          channelId: 'daily-progress',
        },
        trigger: null,
      }).catch(console.error);
    }
  }
});

function RootLayoutNav() {
  const { data: session, isPending } = authClient.useSession();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/sign-in');
    } else if (session && inAuthGroup) {
      router.replace('/(dashboard)' as any);
    }
  }, [session, isPending, segments]);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f8fafc' } }} initialRouteName="(auth)">
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('daily-progress', {
        name: 'Daily Progress',
        importance: Notifications.AndroidImportance.LOW,
        sound: null,
        enableVibrate: false,
        showBadge: false,
      }).catch(console.error);
    }
    Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK).catch(console.error);
  }, []);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
        <StatusBar style="dark" />
        <RootLayoutNav />
        <Toast config={toastConfig} />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
