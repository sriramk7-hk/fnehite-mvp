import React, { useState } from "react";
import { View, TouchableOpacity, Platform } from "react-native";
import { Text } from "@/components/ui/text";
import { useController } from "react-hook-form";
import DateTimePicker from "@react-native-community/datetimepicker";
import type { FormField } from "@/types/component-types";

type DatePickerFieldProps = Pick<FormField, 'label' | 'name'> & {
  control: any;
  [key: string]: any;
};

export function DatePickerField({ label, name, control, ...props }: DatePickerFieldProps) {
  const { field, fieldState } = useController({ name, control });
  const [showPicker, setShowPicker] = useState(false);

  const formattedDate = field.value ? field.value.toDateString() : "Select Date";

  return (
    <View className="mb-4">
      <Text className="mb-1 text-base font-medium text-gray-700 dark:text-white">{label}</Text>
      <TouchableOpacity
        onPress={() => setShowPicker(true)}
        className="border rounded px-3 py-2 bg-gray-100 dark:bg-gray-800"
      >
        <Text className="text-base text-gray-700 dark:text-white">{formattedDate}</Text>
      </TouchableOpacity>
      {showPicker && (
        <DateTimePicker
          value={field.value || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'calendar'}
          onChange={(event, date) => {
            setShowPicker(false);
            if (date) field.onChange(date);
          }}
          {...props}
        />
      )}
      {fieldState.error && (
        <Text className="text-red-500 text-xs mt-1">{fieldState.error.message}</Text>
      )}
    </View>
  );
}
