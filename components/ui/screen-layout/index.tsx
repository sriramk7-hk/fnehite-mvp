import { Box } from "@/components/ui/box";

export const ScreenLayout = ({ children, className = "", ...props }: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => (
  <Box className={`mt-12 pb-4 px-4 ${className}`} {...props}>
    {children}
  </Box>
);