// Asks for an App Store / Play rating now and then, never more: only after a few finished
// lessons, at most once every 60 days, three times ever. The OS also caps how often it shows.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as StoreReview from 'expo-store-review';

const KEY = 'studyfox.review';
const FIRST_AFTER = 8;          // lessons finished before the first ask
const GAP_DAYS = 60;
const MAX_ASKS = 3;

type State = { done: number; asks: number; last: number };

export async function noteWin() {
  try {
    const s: State = { done: 0, asks: 0, last: 0, ...JSON.parse((await AsyncStorage.getItem(KEY)) || '{}') };
    s.done += 1;
    const due = s.asks < MAX_ASKS && s.done >= FIRST_AFTER && Date.now() - s.last > GAP_DAYS * 864e5;
    if (due && (await StoreReview.isAvailableAsync()) && (await StoreReview.hasAction())) {
      s.asks += 1;
      s.last = Date.now();
      await AsyncStorage.setItem(KEY, JSON.stringify(s));
      setTimeout(() => { StoreReview.requestReview().catch(() => {}); }, 900);
      return;
    }
    await AsyncStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}
