import React from "react";
import { Text, View, Button } from "react-native";
import { useController } from "react-hook-form";
import type { FormField } from "@/types/component-types";

type SignaturePadFieldProps = Pick<FormField, 'label' | 'name'> & {
  control: any;
  [key: string]: any;
};

export function SignaturePadField({ label, name, control, ...props }: SignaturePadFieldProps) {
  const { field, fieldState } = useController({ name, control });
  // Placeholder for signature pad logic
  const handleSign = (signature: string) => {
    field.onChange(signature);
  };
  return (
    <View className="mb-4">
      <Text className="mb-1 text-base font-medium text-gray-700 dark:text-white">{label}</Text>
      <Button title="Sign" onPress={() => handleSign("signed-data")}/>
      {field.value && <Text className="mt-1 text-xs">Signature captured</Text>}
      {fieldState.error && (
        <Text className="text-red-500 text-xs mt-1">{fieldState.error.message}</Text>
      )}
    </View>
  );
}
