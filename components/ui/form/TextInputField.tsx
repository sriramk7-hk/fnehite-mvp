import React from "react";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { View } from "react-native";
import { useController } from "react-hook-form";
import type { FormField } from "@/types/component-types";

type TextInputFieldProps = Pick<FormField, 'label' | 'name'> & {
  control: any;
  [key: string]: any;
};

export function TextInputField({ label, name, control, ...props }: TextInputFieldProps) {
  const { field, fieldState } = useController({ name, control });
  return (
    <View className="mb-4">
      <Text className="mb-1 text-base font-medium text-gray-700 dark:text-white">{label}</Text>
      <Input>
        <InputField onBlur={field.onBlur}
        {...props} className="rounded px-3 py-2 text-base dark:bg-gray-800 dark:text-white" placeholder={label || ""} value={field.value || ""} onChangeText={field.onChange} />
      </Input>
      {fieldState.error && (
        <Text className="text-red-500 text-xs mt-1">{fieldState.error.message}</Text>
      )}
    </View>
  );
}
