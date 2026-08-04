import React, { useEffect, useRef, useState } from 'react';
import { Modal, View, StyleSheet, Animated, Text as RNText } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { WHITE, FINHITE_LIGHT } from '@/constants/theme';
import { Spinner } from "@/components/ui/spinner";

type SuccessModalProps = {
  visible: boolean;
  durationSeconds?: number;
  message?: string;
  onDismiss?: () => void;
  loading?: boolean;
};

export default function SuccessModal({
  visible,
  durationSeconds = 2,
  message = 'Success',
  onDismiss,
  loading = false,
}: SuccessModalProps) {
  const theme = useFinhiteTheme();
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const [internalVisible, setInternalVisible] = useState(visible);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (visible) {
      setInternalVisible(true);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1.12, friction: 6, useNativeDriver: true }),
      ]).start(() => {
        Animated.spring(scale, { toValue: 1, friction: 8, useNativeDriver: true }).start();
      });

      if (!loading && durationSeconds && durationSeconds > 0) {
        timer = setTimeout(() => {
          Animated.parallel([
            Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
            Animated.timing(scale, { toValue: 0.9, duration: 180, useNativeDriver: true }),
          ]).start(() => {
            setInternalVisible(false);
            onDismiss && onDismiss();
          });
        }, durationSeconds * 1000);
      }
    } else {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 120, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.9, duration: 120, useNativeDriver: true }),
      ]).start(() => setInternalVisible(false));
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [visible, loading, durationSeconds, onDismiss]);

  if (!internalVisible) return null;

  return (
    <Modal transparent visible={internalVisible} animationType="none" presentationStyle="overFullScreen" statusBarTranslucent>
      <View style={[styles.overlay, { backgroundColor: theme.scrim }]} pointerEvents="auto">
        <Animated.View style={[styles.container, { opacity }]}>
          <Animated.View style={[styles.badge, { backgroundColor: theme.green }, { transform: [{ scale }] }]}>
            {loading ? <Spinner size="large" color={WHITE} /> : <Entypo name="check" size={42} color={WHITE} />}
          </Animated.View>
          <RNText style={[styles.message, { color: WHITE }]}>{message}</RNText>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  badge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: FINHITE_LIGHT.ink,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  message: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
