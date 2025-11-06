import React from "react";
import { ScreenLayout } from "@/components/ui/screen-layout";

export const LayoutContext = React.createContext({});

export const LayoutProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <LayoutContext.Provider value={{}}>
      <ScreenLayout>{children}</ScreenLayout>
    </LayoutContext.Provider>
  );
};
