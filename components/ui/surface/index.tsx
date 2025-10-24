import { Box } from "@/components/ui/box";
import { Platform, useColorScheme } from "react-native";

export const Surface = ({ children, className = "", ...props }: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Box
      className={`bg-white dark:bg-gray-800 rounded-lg ${className}`}
      style={[
        isDark ? {
          backgroundColor: '#1F2937',
          shadowColor: '#000000',
          shadowOffset: { width: -4, height: -4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        } : {
          backgroundColor: '#ffffff',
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
      {children}
    </Box>
  );
};