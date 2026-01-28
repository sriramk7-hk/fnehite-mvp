import React, { useState } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { renderField } from "./index";
import type { FormField } from "@/types/component-types";

type SectionedFormProps = {
  onSubmit?: (data: any) => void;
  className?: string;
  formSections?: Array<{ title: string; fields: FormField[] }>;
  isLoading?: boolean;
};

export function SectionedForm({ onSubmit: handleSubmitProp, className, formSections = [{ title: "", fields: [] }], isLoading = false }: SectionedFormProps) {
  const [sectionIndex, setSectionIndex] = useState(0);
  const methods = useForm({ mode: "onTouched" });
  const { handleSubmit, control, getValues, trigger } = methods;
  const section = formSections[sectionIndex];
  const isLast = sectionIndex === formSections.length - 1;
  const isFirst = sectionIndex === 0;

  const goNext = async () => {
    const valid = await trigger(section.fields.map(f => f.name));
    if (valid && !isLast) setSectionIndex(i => i + 1);
  };
  const goBack = () => {
    if (!isFirst) setSectionIndex(i => i - 1);
  };

  const onSubmit = (data: any) => {
    if (handleSubmitProp) handleSubmitProp(data);
    // else do something with data
  };

  return (
    <FormProvider {...methods}>
      <View className={className}>
        <View className="mb-4">
          <Text className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {sectionIndex + 1} / {formSections.length}
          </Text>
          <View className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full">
            <View
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${((sectionIndex + 1) / formSections.length) * 100}%` }}
            />
          </View>
        </View>
        <Text className="text-xl font-bold mb-4 dark:text-white">{section.title}</Text>
        {section.fields.map((field, idx) => {
          // Type assertion to FormField, assuming your data is correct
          const typedField = field as FormField;
          return renderField(typedField, control);
        })}
        <View className="flex-row justify-between mt-6">
          {!isFirst && (
            <Button onPress={goBack}>
              <ButtonText>Back</ButtonText>
            </Button>
          )}
          {!isLast ? (
            <Button onPress={goNext}>
              <ButtonText>Next</ButtonText>
            </Button>
          ) : (
            <Button onPress={handleSubmit(onSubmit)} disabled={isLoading}>
              <ButtonText>{isLoading ? 'Submitting...' : 'Submit'}</ButtonText>
            </Button>
          )}
        </View>
        <View className="mt-4 flex-row justify-center">
          {formSections.map((_, idx) => (
            <View
              key={idx}
              className={`w-2 h-2 mx-1 rounded-full ${idx === sectionIndex ? 'bg-blue-500' : 'bg-gray-300'}`}
            />
          ))}
        </View>
      </View>
    </FormProvider>
  );
}
