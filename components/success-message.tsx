import React from 'react';
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Spinner } from '@/components/ui/spinner';

interface SuccessMessageProps {
  message: string;
  containerStyle?: ViewStyle;
  iconStyle?: TextStyle;
  textStyle?: TextStyle;
  iconSize?: number;
  iconColor?: string;
  className?: string;
  loading: boolean;
  loadingText: string;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({
  message,
  containerStyle,
  iconStyle,
  textStyle,
  iconSize = 80,
  className = "",
  iconColor = '#4CAF50', 
  loading = false,
  loadingText = "loading..."
}) => {
  if (loading) {
    return (
      <View className={className} style={[styles.container, containerStyle]}>
        <Spinner size="large" color="grey" />
        <Text style={[styles.messageText, textStyle]}>
          {loadingText}
        </Text>
      </View>
    )
  }
  return (
    <View className={className} style={[styles.container, containerStyle]}>
      <MaterialCommunityIcons 
        name="check-circle-outline" 
        size={iconSize} 
        color={iconColor} 
        style={[styles.icon, iconStyle]} 
      />
      <Text style={[styles.messageText, textStyle]}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    marginBottom: 15,
  },
  messageText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2E7D32',
    textAlign: 'center',
    lineHeight: 30,
  },
});

export default SuccessMessage;