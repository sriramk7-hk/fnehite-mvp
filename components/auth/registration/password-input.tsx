import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { FloatingLabelInput } from './floating-label-input';

type Props = {
    value: string;
    onChange: (v: string) => void;
    label?: string;
};

export function PasswordInput({ value, onChange, label = 'Create Password' }: Props) {
    const [visible, setVisible] = useState(false);
    return (
        <FloatingLabelInput
            label={label}
            value={value}
            onChangeText={onChange}
            secureTextEntry={!visible}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="••••••••"
            rightSlot={
                <TouchableOpacity onPress={() => setVisible((v) => !v)} hitSlop={8}>
                    {visible ? <EyeOff size={18} color="#6b7280" /> : <Eye size={18} color="#6b7280" />}
                </TouchableOpacity>
            }
        />
    );
}

export default PasswordInput;
