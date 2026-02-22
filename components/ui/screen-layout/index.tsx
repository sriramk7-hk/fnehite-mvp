import { Box } from "@/components/ui/box";

export const ScreenLayout = ({ children, sideAlone=false, navbarPage=false, className = "", ...props }: {
  children: React.ReactNode;
  className?: string;
  sideAlone?: boolean;
  navbarPage?: boolean;
  [key: string]: any;
}) => {
  return (
    <Box className={`${!sideAlone ? "pt-12" : ""} pb-${navbarPage ? "28" : "4"} px-4 ${className}`} {...props}>
      {children}
    </Box>
  )
};