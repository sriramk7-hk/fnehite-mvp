import React, { useEffect, useRef, useState } from 'react';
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
  style?: any;
  className?: string;
};

const MONTHS = [
  'Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

export default function DateScrollPicker({
  initialDate,
  minYear = 1900,
  maxYear = new Date().getFullYear() + 10,
  onDateSelected,
  itemHeight = 40,
  visibleItemCount = 5,
  style,
  className=""
}: Props) {
  // ensure visibleItemCount is odd
  if (visibleItemCount % 2 === 0) visibleItemCount = visibleItemCount + 1;

  const initial = initialDate || new Date();
  const [selectedDay, setSelectedDay] = useState(initial.getDate());
  const [selectedMonth, setSelectedMonth] = useState(initial.getMonth() + 1); // 1-12
  const [selectedYear, setSelectedYear] = useState(initial.getFullYear());

  const daysCount = getDaysInMonth(selectedYear, selectedMonth);
  const days = Array.from({ length: daysCount }, (_, i) => i + 1);
  const months = MONTHS.map((m, i) => ({ label: m, value: i + 1 }));
  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i);

  const dayRef = useRef<ScrollView | null>(null);
  const monthRef = useRef<ScrollView | null>(null);
  const yearRef = useRef<ScrollView | null>(null);
  const dayLastIndex = useRef<number>(selectedDay - 1);
  const monthLastIndex = useRef<number>(selectedMonth - 1);
  const yearLastIndex = useRef<number>(selectedYear - minYear);

  const offsetPad = (visibleItemCount - 1) / 2;

  useEffect(() => {
    // when initial mounts, scroll to initial indices
    requestAnimationFrame(() => {
      dayRef.current?.scrollTo({ y: (selectedDay - 1) * itemHeight, animated: false });
      monthRef.current?.scrollTo({ y: (selectedMonth - 1) * itemHeight, animated: false });
      yearRef.current?.scrollTo({ y: (selectedYear - minYear) * itemHeight, animated: false });
    });
  }, []);

  useEffect(() => {
    // if selectedDay is larger than daysCount (change of month/year), clamp and adjust scroll
    if (selectedDay > daysCount) {
      setSelectedDay(daysCount);
      requestAnimationFrame(() => {
        dayRef.current?.scrollTo({ y: (daysCount - 1) * itemHeight, animated: true });
      });
    }
  }, [selectedMonth, selectedYear]);

  useEffect(() => {
    // when we have valid selections, emit ISO date
    if (selectedYear && selectedMonth && selectedDay) {
      const mm = String(selectedMonth).padStart(2, '0');
      const dd = String(selectedDay).padStart(2, '0');
      const iso = `${selectedYear}-${mm}-${dd}`;
      onDateSelected && onDateSelected(iso);
    }
  }, [selectedDay, selectedMonth, selectedYear]);

  const onScrollEnd = (
    e: NativeSyntheticEvent<NativeScrollEvent>,
    type: 'day' | 'month' | 'year'
  ) => {
    const y = e.nativeEvent.contentOffset.y;
    const index = Math.round(y / itemHeight);
    if (type === 'day') {
      setSelectedDay(index + 1);
    } else if (type === 'month') {
      setSelectedMonth(index + 1);
    } else {
      setSelectedYear(minYear + index);
    }
  };

  const renderColumn = (
    items: Array<any>,
    ref: React.RefObject<ScrollView | null>,
    onEndType: 'day' | 'month' | 'year',
    renderLabel: (item: any) => string,
    keyPrefix = ''
  ) => {
    const boxHeight = itemHeight * visibleItemCount;
    const centerTop = itemHeight * offsetPad;

    return (
      <View style={[styles.dialBox, { width: 100, height: boxHeight }] }>
        <ScrollView
          ref={ref}
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          decelerationRate={Platform.OS === 'ios' ? 0 : 0.98}
          onMomentumScrollEnd={(e) => onScrollEnd(e, onEndType)}
          onScroll={(e) => {
            // provide a slightly harder haptic 'tick' as user scrolls per item
            try {
              const y = e.nativeEvent.contentOffset.y;
              const idx = Math.round(y / itemHeight);
              let lastRef = dayLastIndex;
              if (onEndType === 'month') lastRef = monthLastIndex;
              if (onEndType === 'year') lastRef = yearLastIndex;
              if (lastRef.current !== idx) {
                lastRef.current = idx;
                // use medium impact for a slightly stronger tick
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }
            } catch (err) {
              // ignore haptics errors
            }
          }}
          contentContainerStyle={{ paddingTop: itemHeight * offsetPad, paddingBottom: itemHeight * offsetPad }}
        >
          {items.map((it, idx) => {
            const label = renderLabel(it);
            // determine if this item is selected (for day/month/year map to index)
            let selected = false;
            if (onEndType === 'day') selected = idx + 1 === selectedDay;
            if (onEndType === 'month') selected = idx + 1 === selectedMonth;
            if (onEndType === 'year') selected = minYear + idx === selectedYear;

            return (
              <View key={`${keyPrefix}-${idx}`} style={{ height: itemHeight, justifyContent: 'center' }}>
                <Text style={[styles.itemText, selected ? styles.selectedText : undefined]}>{label}</Text>
              </View>
            );
          })}
        </ScrollView>
        {/* per-column center highlight */}
        <View pointerEvents="none" style={[styles.dialCenterOverlay, { top: centerTop, height: itemHeight }]} />
      </View>
    );
  };

  return (
    <View className={className} style={[styles.container, style]}>
      {renderColumn(days, dayRef, 'day', (d) => String(d), 'day')}
      {renderColumn(months, monthRef, 'month', (m) => m.label, 'month')}
      {renderColumn(years, yearRef, 'year', (y) => String(y), 'year')}
      {/* center highlight */}
      <View pointerEvents="none" style={[styles.centerOverlay, { height: itemHeight }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  itemText: {
    textAlign: 'center',
    color: '#374151',
    fontSize: 16,
  },
  selectedText: {
    color: '#0a7ea4',
    fontWeight: '700',
    fontSize: 18,
  },
  centerOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
    alignSelf: 'center',
  },
  dialBox: {
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialCenterOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: 'rgba(10,126,164,0.06)',
    alignSelf: 'center',
  },
});
