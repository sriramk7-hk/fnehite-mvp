import { useState } from 'react';
import { VStack } from "@/components/ui/vstack";
import { Input, InputField } from "@/components/ui/input";
import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";
import { TextInputField } from "./TextInputField";
import { SelectField } from "./SelectField";
import { DatePickerField } from "./DatePickerField";
import { FileUploadField } from "./FileUploadField";
import { SignaturePadField } from "./SignaturePadField";
import { SwitchField } from "./SwitchField";
import { useForm, FormProvider } from "react-hook-form";
import type { FormField } from "@/types/component-types";

const fieldComponentMap = {
  text: TextInputField,
  email: TextInputField,
  password: TextInputField,
  select: SelectField,
  date: DatePickerField,
  file: FileUploadField,
  signature: SignaturePadField,
  geolocation: TextInputField, // Placeholder, implement as needed
  static: TextInputField, // Render as disabled field
  boolean: SwitchField,
};

export const renderField = (field: FormField, control: any) => {
  const FieldComponent = fieldComponentMap[field.type] || TextInputField;
  return (
    <FieldComponent
      control={control}
      {...field}
    />
  );
};

interface DynamicFormProps {
  fields: FormField[];
  onSubmit: (data: any) => void;
  submitText?: string;
  isLoading?: boolean;
}

export const DynamicForm = ({ 
  fields, 
  onSubmit, 
  submitText = "Submit",
  isLoading = false 
}: DynamicFormProps) => {
  const methods = useForm();
  const { handleSubmit } = methods;

  const onFormSubmit = (data: any) => {
    onSubmit(data);
  };

  return (
    <FormProvider {...methods}>
      <VStack space="2xl">
        {fields.map((field) => renderField(field, methods.control))}
        <Button onPress={handleSubmit(onFormSubmit)} isDisabled={isLoading} className="mt-4">
          {isLoading && <ButtonSpinner />}
          <ButtonText>{submitText}</ButtonText>
        </Button>
      </VStack>
    </FormProvider>
  );
};