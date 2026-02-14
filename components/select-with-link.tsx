import React, { useState } from 'react';
import { VStack } from '@/components/ui/vstack';
import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';

type Option = { name: string; value: string };

type Props = {
  options: Array<Option>;
  placeholder?: string;
  selectedValue?: string | null;
  onValueChange?: (v: string) => void;
  label?: string; // override text to show on the link
};

export default function SelectWithLink({ options = [], placeholder = 'Select', selectedValue, onValueChange, label }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const displayLabel =
    label ?? options.find((o) => o.value === selectedValue)?.name ?? "";

  return (
    <Select onClose={() => setIsOpen(false)} selectedValue={selectedValue ?? undefined} onValueChange={(v) => {
      setIsOpen(false);
      if (onValueChange) {
        onValueChange(v)
      }
    }}>
      

      <TouchableOpacityLink selectable={true} value={displayLabel} text={placeholder} onPress={() => {setIsOpen(true)}} />

      <SelectPortal closeOnOverlayClick={true} isOpen={isOpen}>
        <SelectBackdrop />
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} label={opt.name} value={opt.value} />
          ))}
        </SelectContent>
      </SelectPortal>
    </Select>
  );
}

export { SelectWithLink };
