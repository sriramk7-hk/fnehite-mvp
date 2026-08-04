import React, { useRef } from "react";
import { View, StyleSheet, Animated, PanResponder, LayoutChangeEvent } from "react-native";
import * as Haptics from 'expo-haptics';
import { Text } from '@/components/ui/text';
import { Entypo } from '@expo/vector-icons';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { WHITE } from '@/constants/theme';

type Props = {
  onConfirm?: () => void;
  confirmed: boolean;
  loading: boolean;
};

export default function SwipeToConfirm({ onConfirm, confirmed, loading }: Props) {
  const theme = useFinhiteTheme();
  const translateX = useRef(new Animated.Value(0)).current;
  const trackWidth = useRef(0);
  const thumbWidth = 56;

  React.useEffect(() => {
    if (!confirmed) {
      translateX.setValue(0);
    }
  }, [confirmed]);

  const maxTranslate = () => Math.max(0, trackWidth.current - thumbWidth - 8);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !confirmed,
      onMoveShouldSetPanResponder: () => !confirmed,
      onPanResponderMove: (e, gestureState) => {
        const x = Math.min(Math.max(0, gestureState.dx), maxTranslate());
        translateX.setValue(x);
      },
      onPanResponderRelease: (e, gestureState) => {
        const reached = gestureState.dx >= maxTranslate() * 0.85;
        if (reached) {
          Animated.timing(translateX, { toValue: maxTranslate(), duration: 180, useNativeDriver: false }).start(async () => {
            try {
              await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (e) {
              /* ignore haptic errors on unsupported devices */
            }
            onConfirm && onConfirm();
          });
        } else {
          Animated.timing(translateX, { toValue: 0, duration: 180, useNativeDriver: false }).start();
        }
      },
    })
  ).current;

  const onLayout = (e: LayoutChangeEvent) => {
    trackWidth.current = e.nativeEvent.layout.width;
  };

  return (
    <View style={styles.swipeContainer} onLayout={onLayout}>
      <View style={[styles.swipeTrack, { backgroundColor: theme.primarySoft }]}>
        <Text
          size="2xl"
          style={[styles.swipeText, { color: theme.ink2 }]}
        >
          {!loading ? confirmed ? 'Confirmed' : 'Slide to confirm' : "Processing"}
        </Text>
        <Animated.View
          style={[
            styles.thumb,
            { backgroundColor: theme.primary, shadowColor: theme.ink },
            { transform: [{ translateX }] },
          ]}
          {...panResponder.panHandlers}
        >
          <Entypo name="rocket" size={34} color={WHITE} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  swipeContainer: {
    marginTop: 12,
  },
  swipeTrack: {
    height: 72,
    borderRadius: 999,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  swipeText: {
    position: 'absolute',
    alignSelf: 'center',
    fontWeight: '600',
  },
  thumb: {
    position: 'absolute',
    left: 4,
    width: 58,
    height: 58,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
});
