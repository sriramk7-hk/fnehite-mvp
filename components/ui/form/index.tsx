import { useState } from 'react';
import { VStack } from "@/components/ui/vstack";
import { Input, InputField } from "@/components/ui/input";
import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'password';
  placeholder?: string;
  required?: boolean;
}

interface DynamicFormProps {
  fields: FormField[];
  onSubmit: (data: Record<string, string>) => void;
  submitText?: string;
  isLoading?: boolean;
}

export const DynamicForm = ({ 
  fields, 
  onSubmit, 
  submitText = "Submit",
  isLoading = false 
}: DynamicFormProps) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <VStack space="2xl">
      {fields.map((field) => (
        <FormControl key={field.name} isRequired={field.required}>
          <FormControlLabel>
            <FormControlLabelText>{field.label}</FormControlLabelText>
          </FormControlLabel>
          <Input variant="underlined">
            <InputField
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChangeText={(text) => setFormData(prev => ({ ...prev, [field.name]: text }))}
              type={field.type}
              secureTextEntry={field.type === 'password'}
            />
          </Input>
        </FormControl>
      ))}
      <Button onPress={handleSubmit} isDisabled={isLoading} className="mt-4">
        {isLoading && <ButtonSpinner />}
        <ButtonText>{submitText}</ButtonText>
      </Button>
    </VStack>
  );
};