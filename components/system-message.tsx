import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated, Dimensions, ViewStyle } from 'react-native';
import { Text } from './ui/text';
import { MaterialIcons } from '@expo/vector-icons'; // expo install @expo/vector-icons

export type MessageType = 'error' | 'info' | 'success';
type PositionType = 'slide-up' | 'slide-down';

export interface SystemMessageProps {
  message: string;
  type: MessageType;
  position?: PositionType;
  style?: ViewStyle;
  persistent?: boolean;
}

const screenHeight = Dimensions.get('window').height;

const SystemMessage: React.FC<SystemMessageProps> = ({ message, type, position, style, persistent }) => {
  const slideAnim = useRef(new Animated.Value(0)).current;

  const config = {
    error: { backgroundColor: '#FFE5E5', icon: 'error-outline', iconColor: '#D32F2F', textColor: '#333333' },
    info: { backgroundColor: '#E3F2FD', icon: 'info-outline', iconColor: '#1976D2', textColor: '#333333' },
    success: { backgroundColor: '#E8F5E9', icon: 'check-circle-outline', iconColor: '#388E3C', textColor: '#333333' },
  }[type];

  const isFixed = position === 'slide-up' || position === 'slide-down';

  useEffect(() => {
    if (isFixed && !persistent) {
      Animated.timing(slideAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start(() => {
        const timer = setTimeout(() => {
          Animated.timing(slideAnim, { toValue: 0, duration: 500, delay: 3000, useNativeDriver: true }).start();
        }, 3000);

        return () => clearTimeout(timer);
      });
    } else if (isFixed && persistent) {
      Animated.timing(slideAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    }
  }, [position, isFixed, slideAnim, persistent]);

  let animatedStyle: ViewStyle | {};
  
  if (isFixed) {
    const translateY = slideAnim.interpolate({
      inputRange: [0, 1],
      outputRange: position === 'slide-up' ? [screenHeight, 0] : [-100, 0],
    });

    animatedStyle = {
      position: 'absolute',
      left: 0,
      right: 0,
      zIndex: 9999,
      ...(position === 'slide-up' ? { bottom: 40 } : { top: 40 }),
      transform: [{ translateY }],
      opacity: slideAnim,
    };
  } else {
    animatedStyle = style ? style : {};
  }

  return (
    <Animated.View style={[
      styles.baseContainer, 
      { backgroundColor: config.backgroundColor }, 
      animatedStyle
    ]}>
      <MaterialIcons name={config.icon as any} size={24} color={config.iconColor} style={styles.icon} />
      <Text style={[styles.messageText, { color: config.textColor }]}>
        {message}
      </Text>
    </Animated.View>
  );
};

export default SystemMessage;


const styles = StyleSheet.create({
  baseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginLeft: 15,
    marginRight: 15,
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  icon: {
    marginRight: 10,
  },
  messageText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
});