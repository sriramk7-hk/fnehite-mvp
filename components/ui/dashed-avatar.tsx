import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { WHITE } from '@/constants/theme';

type Props = {
  name?: string;
  imageUrl?: string | null;
  size?: number;
  dashed?: boolean;
};

function getInitials(name?: string) {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

export function DashedAvatar({ name, imageUrl, size = 96, dashed = true }: Props) {
  const theme = useFinhiteTheme();
  const inner = size - 12;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {dashed ? (
        <View
          style={[
            styles.dashedBorder,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderColor: theme.primary,
            },
          ]}
        />
      ) : null}
      <View
        style={{
          width: inner,
          height: inner,
          borderRadius: inner / 2,
          backgroundColor: theme.primary,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={{ width: inner, height: inner }} contentFit="cover" />
        ) : (
          <Text style={{ color: WHITE, fontSize: inner * 0.36, fontWeight: '700' }}>
            {getInitials(name)}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dashedBorder: {
    position: 'absolute',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
});
