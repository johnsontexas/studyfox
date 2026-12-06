import { Fraunces_600SemiBold, Fraunces_600SemiBold_Italic, Fraunces_700Bold } from '@expo-google-fonts/fraunces';
import { SourceSerif4_400Regular, SourceSerif4_600SemiBold } from '@expo-google-fonts/source-serif-4';
import { InstrumentSans_400Regular, InstrumentSans_400Regular_Italic, InstrumentSans_500Medium, InstrumentSans_500Medium_Italic, InstrumentSans_600SemiBold, InstrumentSans_600SemiBold_Italic, InstrumentSans_700Bold, InstrumentSans_700Bold_Italic } from '@expo-google-fonts/instrument-sans';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as Sentry from '@sentry/react-native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, AppState, View } from 'react-native';
import { Text } from '../components/AppText';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AgreeGate from '../components/AgreeGate';
import AnnouncementPopup from '../components/AnnouncementPopup';
import { syncPushToken } from '../lib/announcements';
import { DialogHost } from '../components/AndroidDialogs';
import { contentClient, fetchStatus, handleAuthLink, initCloud, isPulling } from '../lib/cloud';
import * as Linking from 'expo-linking';
import { Icon } from '../components/ui';
import { SUPPORT_EMAIL } from '../lib/shared';
import { type } from '../lib/theme';
import { bank, foxUnlocked, initContent, loadAvatarItems, store, TERMS_VERSION } from '../lib/shared';
import { reschedule, wireNotificationTaps } from '../lib/reminders';
import { hydrate } from '../lib/storage';
import { ageBlockedUntil, needsOnboarding, useStore, wireStore } from '../lib/store-hooks';
import { useAppearanceSetting, useColors, useScheme } from '../lib/theme';

// Crash and error monitoring (Sentry project studyfox-app; the website uses studyfox-web, see js/sentry.js).
// The DSN is public by design. No personal data is sent and replays mask all text and images.
Sentry.init({
  dsn: 'https://4a84b32ce177e68c1ad477fc781a44cc@o4512546004533248.ingest.us.sentry.io/4512546675359744',
  environment: __DEV__ ? 'development' : 'production',
  sendDefaultPii: false,
  tracesSampleRate: __DEV__ ? 1.0 : 0.1,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 1.0,
  integrations: [Sentry.mobileReplayIntegration({ maskAllText: true, maskAllImages: true, maskAllVectors: true })],
  enableLogs: true,
});

SplashScreen.preventAutoHideAsync();

function RootLayout() {
  const [ready, setReady] = useState(false);
  const [fontsLoaded] = useFonts({ Fraunces_600SemiBold, Fraunces_700Bold, Fraunces_600SemiBold_Italic, SourceSerif4_400Regular, SourceSerif4_600SemiBold,
    InstrumentSans_400Regular, InstrumentSans_400Regular_Italic, InstrumentSans_500Medium, InstrumentSans_500Medium_Italic, InstrumentSans_600SemiBold, InstrumentSans_600SemiBold_Italic, InstrumentSans_700Bold, InstrumentSans_700Bold_Italic });
  useEffect(() => {
    hydrate().catch(console.warn).finally(() => {
      wireStore();
      setReady(true);
      initCloud().catch(console.warn);
      // Google sign-in hands its one-time code back through a link; finish it whether the app was
      // reopened with the link (common on Android) or was already running.
      const onLink = (url: string | null) => handleAuthLink(url)?.catch((e) => console.warn('Sign-in failed', e?.message));
      Linking.getInitialURL().then(onLink);
      Linking.addEventListener('url', ({ url }) => onLink(url));
      // Lessons, decks, and custom questions come from Supabase (edited in the website's admin console).
      // The saved copy applies instantly; newer content redraws every screen when it arrives.
      initContent(contentClient()).then((changed) => { if (changed) store.emit(); }).catch(console.warn);
      // Extra fox items added in Supabase (avatar_items).
      loadAvatarItems(contentClient()).then((n: number) => { if (n) { foxUnlocked(); store.emit(); } });
      // Build the numbered question bank in the background so the first answer doesn't stall.
      // Skipped in development: unoptimized dev JS takes minutes here and freezes every tap.
      if (!__DEV__) setTimeout(() => { bank('SAT'); bank('ACT'); }, 1500);
      // Keep study reminders current: skip today once you've studied, and mention the latest streak.
      let t: ReturnType<typeof setTimeout> | null = null;
      const later = () => { if (t) clearTimeout(t); t = setTimeout(reschedule, 3000); };
      reschedule();
      wireNotificationTaps();
      store.onSave(later);
      store.onChange(later);
      AppState.addEventListener('change', (a) => {
        if (a !== 'active') return;
        later();
        initContent(contentClient()).then((changed) => { if (changed) store.emit(); }).catch(() => {});
      });
    });
  }, []);
  useEffect(() => { if (ready && fontsLoaded) SplashScreen.hideAsync(); }, [ready, fontsLoaded]);
  if (!ready || !fontsLoaded) return null;
  return <App />;
}

function App() {
  useStore();
  useAppearanceSetting();
  const scheme = useScheme();
  const c = useColors();
  const signedIn = !!store.user();
  const blocked = !!ageBlockedUntil();
  const onboarding = signedIn && needsOnboarding();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const theme = { ...base, colors: { ...base.colors, background: c.bg, card: c.card, text: c.label, border: c.sep, primary: c.tint } };
  const s = store.data().settings;
  const needsAgree = signedIn && !onboarding && s.legal?.version !== TERMS_VERSION;

  // Maintenance mode from the website's admin console; admins keep using the app.
  const [down, setDown] = useState<string | null>(null);
  useEffect(() => {
    const check = () => fetchStatus().then((st) => setDown(st?.maintenance && !st.admin ? st.message || '' : null)).catch(() => {});
    check();
    // Keep this phone's push token saved so announcements reach it (only if notifications are allowed).
    if (signedIn) syncPushToken().catch(() => {});
    const sub = AppState.addEventListener('change', (a) => { if (a === 'active') check(); });
    return () => sub.remove();
  }, [signedIn]);
  if (down !== null) {
    return (
      <View style={{ flex: 1, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 }}>
        <Icon name="power" size={40} color={c.tint} />
        <Text style={[type.title2, { color: c.label, textAlign: 'center' }]}>StudyFox is taking a short break</Text>
        <Text style={[type.body, { color: c.label2, textAlign: 'center' }]}>{down || "We're making some updates and will be back soon. Your progress is saved."}</Text>
        <Text style={[type.footnote, { color: c.label2 }]}>{SUPPORT_EMAIL}</Text>
      </View>
    );
  }

  // Just signed in with Google/Apple: wait for the account's progress before deciding on onboarding.
  if (onboarding && store.user()?.cloud && isPulling()) {
    return <View style={{ flex: 1, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={c.tint} size="large" /></View>;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: c.bg }}>
      <ThemeProvider value={theme}>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
          <Stack.Protected guard={blocked}>
            <Stack.Screen name="too-young" />
          </Stack.Protected>
          <Stack.Protected guard={!blocked && !signedIn}>
            <Stack.Screen name="login" />
          </Stack.Protected>
          <Stack.Protected guard={!blocked && onboarding}>
            <Stack.Screen name="welcome" />
          </Stack.Protected>
          <Stack.Protected guard={!blocked && signedIn && !onboarding}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Screen name="doc/[name]" options={{ presentation: 'modal' }} />
          <Stack.Screen name="auth-callback" />
        </Stack>
        {needsAgree ? <AgreeGate /> : null}
        {signedIn && !onboarding && !needsAgree && !blocked ? <AnnouncementPopup /> : null}
        <DialogHost />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

export default Sentry.wrap(RootLayout);
