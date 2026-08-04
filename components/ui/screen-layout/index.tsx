import { Box } from "@/components/ui/box";
import { ScrollView, NativeSyntheticEvent, NativeScrollEvent, View } from "react-native";
import { useScrollStore } from "@/stores/scroll-store";
import React, { useEffect, useCallback, useRef } from 'react';
import { useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurHeaderBackground } from "@/components/ui/blur-header-background";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";

export const ScreenLayout = ({
  children,
  sideAlone = false,
  navbarPage = false,
  className = "",
  scrollable = true,
  fixedHeader,
  refreshControl,
  onScroll,
  onEndReached,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  sideAlone?: boolean;
  navbarPage?: boolean;
  scrollable?: boolean;
  fixedHeader?: React.ReactNode;
  refreshControl?: any;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onEndReached?: () => void;
  [key: string]: any;
}) => {
  const { setIsScrolled } = useScrollStore();
  const scrollRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();
  const theme = useFinhiteTheme();

  // We place our custom fixed header directly below the thin device notch
  const headerHeight = insets.top + 5;

  useFocusEffect(
    useCallback(() => {
      // Reset scroll state whenever the screen layout gains focus
      setIsScrolled(false);
      // Also scroll to top
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, [setIsScrolled])
  );

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsScrolled(offsetY > 10);
    if (onScroll) onScroll(event);
  };

  const isCloseToBottom = ({ layoutMeasurement, contentOffset, contentSize }: NativeScrollEvent) => {
    const paddingToBottom = 20;
    return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
  };

  const onScrollEvent = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    handleScroll(event);
    if (onEndReached && isCloseToBottom(event.nativeEvent)) {
      onEndReached();
    }
  };

  // 12 units = 48px approx. If fixedHeader, we add 80px space.
  const topPadding = !sideAlone ? (fixedHeader ? headerHeight + 80 : headerHeight + 10) : 0;

  const content = (
    <Box
      style={{ paddingTop: topPadding }}
      className={`pb-${navbarPage ? "28" : "4"} px-4 ${className}`}
      {...props}
    >
      {children}
    </Box>
  );

  const renderFixedHeader = () => {
    if (!fixedHeader) return null;
    return (
      <View
        pointerEvents="box-none"
        className="absolute left-0 right-0 px-4"
        style={{ top: headerHeight, zIndex: 100, elevation: 10 }}
      >
        {fixedHeader}
      </View>
    );
  };

  const rootBg = sideAlone ? undefined : { backgroundColor: theme.bg };

  if (!scrollable) {
    return (
      <View className="flex-1" style={rootBg}>
        {content}
        {renderFixedHeader()}
        {!sideAlone && <BlurHeaderBackground />}
      </View>
    );
  }

  return (
    <View className="flex-1" style={rootBg}>
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={refreshControl}
        onScroll={onScrollEvent}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {content}
      </ScrollView>
      {renderFixedHeader()}
      {!sideAlone && <BlurHeaderBackground />}
    </View>
  );
};