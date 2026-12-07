import { Redirect } from 'expo-router';
import { store } from '../lib/shared';
import { useStore } from '../lib/store-hooks';

// Google sign-in returns here. The code is finished in app/_layout.tsx (handleAuthLink); until then the
// home screen is locked, so wait on the login screen and the app moves on by itself once signed in.
export default function AuthCallback() {
  useStore();
  return <Redirect href={store.user() ? '/' : '/login'} />;
}
