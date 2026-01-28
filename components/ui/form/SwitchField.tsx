import React from "react";
import { View } from "react-native";
import { Switch } from '@/components/ui/switch';
import { Text } from "@/components/ui/text";
import { useController } from "react-hook-form";
import type { FormField } from "@/types/component-types";

type SwitchFieldProps = Pick<FormField, 'label' | 'name'> & {
  control: any;
  [key: string]: any;
};

export function SwitchField({ label, name, control, ...props }: SwitchFieldProps) {
  const { field, fieldState } = useController({ name, control });
  return (
    <View className="mb-4 flex-row items-center justify-between">
      <Text className="text-base font-medium text-gray-700 dark:text-white">{label}</Text>
      <Switch
        value={!!field.value}
        onValueChange={field.onChange}
        {...props}
      />
      {fieldState.error && (
        <Text className="text-red-500 text-xs mt-1 absolute left-0 right-0 top-full text-center">{fieldState.error.message}</Text>
      )}
    </View>
  );
}
