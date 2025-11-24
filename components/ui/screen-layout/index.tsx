import { Box } from "@/components/ui/box";

export const ScreenLayout = ({ children, sideAlone=false, className = "", ...props }: {
  children: React.ReactNode;
  className?: string;
  sideAlone?: boolean;
  [key: string]: any;
}) => (
  <Box className={`${!sideAlone ? "pt-12" : ""} pb-4 px-4 ${className}`} {...props}>
    {children}
  </Box>
);