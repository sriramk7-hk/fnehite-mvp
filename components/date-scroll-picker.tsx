import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';

type Props = {
  initialDate?: Date;
  minYear?: number;
  maxYear?: number;
  onDateSelected?: (dateISO: string) => void;
  itemHeight?: number;
  visibleItemCount?: number; // must be odd
  monthFormat?: 'short' | 'long';
  style?: any;
  className?: string;
};

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

export default function DateScrollPicker({
  initialDate,
  minYear = 1900,
  maxYear = new Date().getFullYear() + 10,
  onDateSelected,
  itemHeight = 44,
  visibleItemCount = 7,
  monthFormat = 'long',
  style,
  className = '',
}: Props) {
  if (visibleItemCount % 2 === 0) visibleItemCount = visibleItemCount + 1;

  const initial = initialDate || new Date();
  const [selectedDay, setSelectedDay] = useState(initial.getDate());
  const [selectedMonth, setSelectedMonth] = useState(initial.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(initial.getFullYear());

  const daysCount = getDaysInMonth(selectedYear, selectedMonth);
  const days = useMemo(() => Array.from({ length: daysCount }, (_, i) => i + 1), [daysCount]);
  const monthNames = monthFormat === 'long' ? MONTHS_LONG : MONTHS_SHORT;
  const months = useMemo(
    () => monthNames.map((m, i) => ({ label: m, value: i + 1 })),
    [monthFormat],
  );
  const years = useMemo(
    () => Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i),
    [minYear, maxYear],
  );

  const dayRef = useRef<ScrollView | null>(null);
  const monthRef = useRef<ScrollView | null>(null);
  const yearRef = useRef<ScrollView | null>(null);
  const dayLastIndex = useRef<number>(selectedDay - 1);
  const monthLastIndex = useRef<number>(selectedMonth - 1);
  const yearLastIndex = useRef<number>(selectedYear - minYear);

  const offsetPad = (visibleItemCount - 1) / 2;
  const boxHeight = itemHeight * visibleItemCount;
  const centerTop = itemHeight * offsetPad;

  // Clamp day if month/year changes reduce day count
  useEffect(() => {
    if (selectedDay > daysCount) {
      setSelectedDay(daysCount);
      requestAnimationFrame(() => {
        dayRef.current?.scrollTo({ y: (daysCount - 1) * itemHeight, animated: true });
      });
    }
  }, [selectedMonth, selectedYear, daysCount]);

  // Emit ISO date whenever any part changes
  useEffect(() => {
    if (selectedYear && selectedMonth && selectedDay) {
      const mm = String(selectedMonth).padStart(2, '0');
      const dd = String(selectedDay).padStart(2, '0');
      const iso = `${selectedYear}-${mm}-${dd}`;
      onDateSelected && onDateSelected(iso);
    }
  }, [selectedDay, selectedMonth, selectedYear]);

  const onMomentumEnd = (
    e: NativeSyntheticEvent<NativeScrollEvent>,
    type: 'day' | 'month' | 'year',
  ) => {
    const y = e.nativeEvent.contentOffset.y;
    const index = Math.round(y / itemHeight);
    if (type === 'day') setSelectedDay(index + 1);
    else if (type === 'month') setSelectedMonth(index + 1);
    else setSelectedYear(minYear + index);
  };

  const renderColumn = (
    items: Array<any>,
    ref: React.RefObject<ScrollView | null>,
    onEndType: 'day' | 'month' | 'year',
    initialIndex: number,
    renderLabel: (item: any) => string,
    align: 'center' | 'left' | 'right',
    keyPrefix = '',
  ) => {
    const selectedIndex =
      onEndType === 'day' ? selectedDay - 1
        : onEndType === 'month' ? selectedMonth - 1
          : selectedYear - minYear;

    return (
      <View style={{ flex: 1, height: boxHeight }}>
        <ScrollView
          ref={ref}
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          snapToAlignment="start"
          decelerationRate="normal"
          bounces
          overScrollMode="never"
          scrollEventThrottle={16}
          contentOffset={{ x: 0, y: initialIndex * itemHeight }}
          onMomentumScrollEnd={(e) => onMomentumEnd(e, onEndType)}
          onScroll={(e) => {
            const y = e.nativeEvent.contentOffset.y;
            const idx = Math.round(y / itemHeight);
            const lastRef =
              onEndType === 'day' ? dayLastIndex
                : onEndType === 'month' ? monthLastIndex
                  : yearLastIndex;
            if (lastRef.current !== idx) {
              lastRef.current = idx;
              Haptics.selectionAsync().catch(() => { });
            }
          }}
          contentContainerStyle={{
            paddingTop: itemHeight * offsetPad,
            paddingBottom: itemHeight * offsetPad,
          }}
        >
          {items.map((it, idx) => {
            const label = renderLabel(it);
            const distance = Math.abs(idx - selectedIndex);
            const s = itemStyleForDistance(distance);
            return (
              <View
                key={`${keyPrefix}-${idx}`}
                style={{
                  height: itemHeight,
                  justifyContent: 'center',
                  paddingHorizontal: 12,
                  alignItems: align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end',
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: s.fontSize,
                    fontWeight: s.fontWeight as any,
                    color: s.color,
                  }}
                >
                  {label}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <View className={className} style={[styles.container, { height: boxHeight }, style]}>
      <View style={styles.columns}>
        {renderColumn(months, monthRef, 'month', selectedMonth - 1, (m) => m.label, 'left', 'month')}
        {renderColumn(days, dayRef, 'day', selectedDay - 1, (d) => String(d), 'center', 'day')}
        {renderColumn(years, yearRef, 'year', selectedYear - minYear, (y) => String(y), 'right', 'year')}
      </View>

      <View pointerEvents="none" style={[styles.centerBand, { top: centerTop, height: itemHeight }]} />
    </View>
  );
}

function itemStyleForDistance(distance: number): {
  fontSize: number;
  fontWeight: string;
  color: string;
} {
  switch (distance) {
    case 0:
      return { fontSize: 24, fontWeight: '700', color: '#0f172a' };
    case 1:
      return { fontSize: 18, fontWeight: '400', color: '#9ca3af' };
    case 2:
      return { fontSize: 16, fontWeight: '300', color: '#cbd5e1' };
    case 3:
      return { fontSize: 14, fontWeight: '200', color: '#dbe1e9' };
    default:
      return { fontSize: 14, fontWeight: '200', color: '#9ca3af' };
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
  },
  columns: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  centerBand: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
});

void Platform;
