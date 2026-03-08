import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { THEME_COLORS } from '@/constants/theme';
import { Text } from '@/components/ui/text';

type Props = {
  step: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
  nextLabel?: string;
  backLabel?: string;
  allowNextOnLastStep?: boolean;
  className?: string;
};

export default function ProgressNavigation({ className="", step, total, onNext, onBack, nextLabel = 'Next', backLabel = 'Back', allowNextOnLastStep = false }: Props) {
  const tint = THEME_COLORS[500];
  const disableNext = step >= total && !allowNextOnLastStep;

  const dots = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <View style={styles.container} className={className}>
      <View style={styles.progressRow}>
        {dots.map((d) => (
          <View
            key={`dot-${d}`}
            style={[
              styles.dot,
              d === step ? { backgroundColor: tint, width: 28 } : { backgroundColor: '#ddd', borderColor: '#e5e7eb', borderWidth: 1 },
            ]}
          />
        ))}
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={onBack} disabled={step <= 1} style={[styles.controlBtn, step <= 1 ? styles.disabled : undefined]}>
          <Text style={[styles.controlText]}>‹</Text>
          <Text style={[styles.label]}>{backLabel}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onNext} disabled={disableNext} style={[styles.nextBtn, disableNext ? styles.disabledNext : undefined]}>
          <Text style={[styles.labelNext]}>{nextLabel}</Text>
          <Text style={[styles.controlText, { color: '#fff' }]}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: 'transparent',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
  dot: {
    height: 8,
    borderRadius: 12,
    width: 8,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME_COLORS[500],
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  controlText: {
    fontSize: 20,
    marginHorizontal: 6,
  },
  label: {
    fontSize: 14,
  },
  labelNext: {
    color: '#fff',
    fontSize: 14,
    marginRight: 8,
  },
  disabled: {
    opacity: 0.4,
  },
  disabledNext: {
    opacity: 0.6,
    backgroundColor: '#94a3b8',
  },
});

export { ProgressNavigation };
