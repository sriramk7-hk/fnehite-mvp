import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { FloatingLabelInput } from './floating-label-input';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type Props = {
    value: string;
    onChange: (v: string) => void;
    label?: string;
};

export function PasswordInput({ value, onChange, label = 'Create Password' }: Props) {
    const theme = useFinhiteTheme();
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
                    {visible ? <EyeOff size={18} color={theme.muted} /> : <Eye size={18} color={theme.muted} />}
                </TouchableOpacity>
            }
        />
    );
}

export default PasswordInput;
