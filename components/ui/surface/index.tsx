import { Box } from "@/components/ui/box";
import { Platform, useColorScheme } from "react-native";
import { THEME_COLORS } from "@/constants/theme";
import BackgroundGradient from "@/components/ui/background-gradient";
import { ACCENT_COLORS } from "@/constants/theme";

export const Surface = ({ isGradient, children, themed, className = "", ...props }: {
  children: React.ReactNode;
  className?: string;
  themed?: boolean
  isGradient?: boolean
  [key: string]: any;
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  let color = themed ? THEME_COLORS["50"] : "#ffffff"

  return (
    <Box
      className={`bg-white border overflow-hidden border-gray-100 shadow-sm dark:bg-gray-800 rounded-lg ${className}`}
      style={[
        isDark ? {
          backgroundColor: '#1F2937',
          shadowColor: '#000000',
          shadowOffset: { width: -4, height: -4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        } : {
          backgroundColor: color,
          shadowColor: '#a1a1aa',
          shadowOffset: { width: -8, height: -8 },
          shadowOpacity: 0.4,
          shadowRadius: 12,
        },
        Platform.OS === 'android' ? {
          elevation: 8,
        } : null,
        props.style
      ]}
      {...props}
    >
      {
        isGradient ? (
          <BackgroundGradient colors={[ACCENT_COLORS.finhite_blue, '#1d4ed8']} start={[0, 0]} end={[1, 1]}>
            {children}
          </BackgroundGradient>
        ) : children
      }
    </Box>
  );
};