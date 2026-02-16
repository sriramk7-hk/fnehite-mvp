import React, { useEffect, useRef, useState } from 'react';
import { Modal, View, StyleSheet, Animated, Text as RNText } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { ACCENT_COLORS } from '@/constants/theme';

type SuccessModalProps = {
  visible: boolean;
  durationSeconds?: number; // how long to show before auto-dismiss; if omitted, stays until onDismiss called
  message?: string;
  onDismiss?: () => void;
};

export default function SuccessModal({ visible, durationSeconds = 2, message = 'Success', onDismiss }: SuccessModalProps) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const [internalVisible, setInternalVisible] = useState(visible);

  useEffect(() => {
    let timer: any;
    if (visible) {
      setInternalVisible(true);
      // animate in with a pop
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1.12, friction: 6, useNativeDriver: true }),
      ]).start(() => {
        // small settle back
        Animated.spring(scale, { toValue: 1, friction: 8, useNativeDriver: true }).start();
      });

      if (durationSeconds && durationSeconds > 0) {
        timer = setTimeout(() => {
          // animate out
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
      // hide immediately
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 120, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.9, duration: 120, useNativeDriver: true }),
      ]).start(() => setInternalVisible(false));
    }

    return () => clearTimeout(timer);
  }, [visible]);

  if (!internalVisible) return null;

  return (
    <Modal transparent visible={internalVisible} animationType="none" presentationStyle="overFullScreen" statusBarTranslucent>
      <View style={styles.overlay} pointerEvents="auto">
        <Animated.View style={[styles.container, { opacity: opacity }]}>
          <Animated.View style={[styles.badge, { transform: [{ scale }] }]}>
            <Entypo name="check" size={42} color="white" />
          </Animated.View>
          <RNText style={styles.message}>{message}</RNText>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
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
    backgroundColor: ACCENT_COLORS.finhite_green,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  message: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
