import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Keep at least the top 20% of the current window clear, including after rotation. */
export function useDrawerMaxHeight() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return Math.max(0, height - Math.max(height * 0.2, insets.top));
}
