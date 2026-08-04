import { Box } from "@/components/ui/box";
import { WHITE } from "@/constants/theme";

export const Surface = ({ children, themed, className = "", ...props }: {
  children: React.ReactNode;
  className?: string;
  themed?: boolean;
  [key: string]: any;
}) => {
  return (
    <Box
      className={`overflow-hidden rounded-2xl bg-white ${className}`}
      style={[
        props.style,
        {
          backgroundColor: WHITE,
          borderWidth: 1,
          borderColor: 'rgba(35,31,61,0.14)',
        },
      ]}
      {...props}
    >
      {children}
    </Box>
  );
};
