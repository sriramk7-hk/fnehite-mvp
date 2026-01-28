import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { useController } from "react-hook-form";
import * as DocumentPicker from "expo-document-picker";
import type { FormField } from "@/types/component-types";

type FileUploadFieldProps = Pick<FormField, 'label' | 'name'> & {
  control: any;
  [key: string]: any;
};

export function FileUploadField({ label, name, control, ...props }: FileUploadFieldProps) {
  const { field, fieldState } = useController({ name, control });
  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({});
    if (result && 'assets' in result && Array.isArray(result.assets) && result.assets.length > 0) {
      field.onChange(result.assets[0]);
    } else if (result && 'name' in result) {
      // fallback for older API or single file
      field.onChange(result);
    }
  };

  const removeFile = () => {
    field.onChange(null);
  };

  const mimeType = field.value?.mimeType || field.value?.type;
  const isImage = mimeType?.startsWith('image/');
  const isPdf = mimeType === 'application/pdf';
  const fileName = field.value?.name || (field.value?.uri ? field.value.uri.split('/').pop() : '');

  return (
    <View className="mb-4">
      <View className="flex-row justify-between items-center">
        <Text className="font-medium w-3/4 text-lg text-gray-700 dark:text-white">{label}</Text>
        {!field.value ? (
          <Button onPress={pickFile} className="px-2 py-1">
            <ButtonText>Upload</ButtonText>
          </Button>
        ) : (
          <Button onPress={removeFile} className="px-2 py-1 bg-red-500">
            <ButtonText>Delete</ButtonText>
          </Button>
        )}
      </View>
      {field.value && (
        <View className="mt-2">
          {isImage ? (
            <Image source={{ uri: field.value.uri }} style={{ width: 120, height: 120 }} />
          ) : isPdf ? (
            <View className="bg-red-100 p-2 rounded items-center justify-center">
              <Text className="text-red-600 font-bold">PDF - {fileName}</Text>
            </View>
          ) : (
            <Text className="text-sm">{fileName}</Text>
          )}
        </View>
      )}
      {fieldState.error && (
        <Text className="text-red-500 text-xs mt-1">{fieldState.error.message}</Text>
      )}
    </View>
  );
}
