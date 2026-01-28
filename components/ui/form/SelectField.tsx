import React from "react";
import { Select, SelectTrigger, SelectInput, SelectPortal, SelectBackdrop, SelectContent, SelectItem } from "@/components/ui/select";
import { View } from "react-native";
import { Text } from "@/components/ui/text";
import { useController } from "react-hook-form";
import type { FormField } from "@/types/component-types";

type SelectFieldProps = Pick<FormField, 'label' | 'name' | 'options'> & {
  control: any;
  [key: string]: any;
};

export function SelectField({ label, name, control, options = [], ...props }: SelectFieldProps) {
  const { field, fieldState } = useController({ name, control });
  return (
    <View className="mb-4">
      <Text className="mb-1 text-base font-medium text-gray-700 dark:text-white">{label}</Text>
      <Select selectedValue={field.value} onValueChange={field.onChange} {...props}>
        <SelectTrigger className={`border rounded px-3 py-2 text-base dark:bg-gray-800 dark:text-white`}>
          <SelectInput placeholder="Select an option" />
        </SelectTrigger>
        <SelectPortal>
          <SelectBackdrop />
          <SelectContent>
            {options.map((option: string, index: number) => (
              <SelectItem key={option} label={option} value={option} />
            ))}
          </SelectContent>
        </SelectPortal>
      </Select>
      {fieldState.error && (
        <Text className="text-red-500 text-xs mt-1">{fieldState.error.message}</Text>
      )}
    </View>
  );
}
