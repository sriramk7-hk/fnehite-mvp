import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface NativeDatePickerProps {
    value?: Date | string;
    onChange: (date: Date) => void;
    placeholder?: string;
    style?: any;
    textStyle?: any;
    textColor?: string;
}

export function NativeDatePicker({ value, onChange, placeholder, style, textStyle, textColor }: NativeDatePickerProps) {
    const [show, setShow] = useState(false);

    // Support both Date objects and ISO strings
    const dateValue = value ? (typeof value === 'string' ? new Date(value) : value) : new Date();

    const handlePickerChange = (event: any, selectedDate?: Date) => {
        setShow(Platform.OS === 'ios');
        
        if (selectedDate) {
            onChange(selectedDate);
        }
    };

    const formattedDate = dateValue instanceof Date && !isNaN(dateValue.getTime()) 
        ? dateValue.toLocaleDateString() 
        : '';

    const displayValue = value ? formattedDate : (placeholder || 'Select Date');

    return (
        <View>
            <Pressable onPress={() => setShow(true)} style={[styles.inputBox, style]}>
                <Text style={[
                    styles.inputText, 
                    textStyle, 
                    !value && styles.placeholderText,
                    textColor && { color: textColor }
                ]}>
                    {displayValue}
                </Text>
                <MaterialCommunityIcons name="calendar-blank" size={20} color="#64748b" />
            </Pressable>

            {show && (
                <DateTimePicker
                    value={dateValue}
                    mode="date"
                    display="default"
                    onChange={handlePickerChange}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 10,
        padding: 12,
        backgroundColor: '#f8fafc',
    },
    inputText: {
        fontSize: 15,
        color: '#0f172a',
    },
    placeholderText: {
        color: '#94a3b8',
    },
});
