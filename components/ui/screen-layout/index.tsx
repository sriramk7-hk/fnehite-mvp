import { Box } from "@/components/ui/box";
import { ScrollView, NativeSyntheticEvent, NativeScrollEvent } from "react-native";
import { useScrollStore } from "@/stores/scroll-store";
import React, { useEffect, useCallback, useRef } from 'react';
import { useFocusEffect } from "expo-router";

export const ScreenLayout = ({
  children,
  sideAlone = false,
  navbarPage = false,
  className = "",
  scrollable = true,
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
  refreshControl?: any;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onEndReached?: () => void;
  [key: string]: any;
}) => {
  const { setIsScrolled } = useScrollStore();
  const scrollRef = useRef<ScrollView>(null);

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

  const content = (
    <Box className={`${!sideAlone ? "pt-12" : ""} pb-${navbarPage ? "28" : "4"} px-4 ${className}`} {...props}>
      {children}
    </Box>
  );

  if (!scrollable) {
    return content;
  }

  return (
    <ScrollView
      ref={scrollRef}
      className="flex-1"
      refreshControl={refreshControl}
      onScroll={onScrollEvent}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
    >
      {content}
    </ScrollView>
  );
};