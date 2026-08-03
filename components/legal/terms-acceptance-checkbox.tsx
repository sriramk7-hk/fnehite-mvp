import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { Text } from '@/components/ui/text';
import { THEME_COLORS, ACCENT_COLORS } from '@/constants/theme';
import { TERMS_AND_CONDITIONS_URL } from '@/constants/constants';

type Props = {
    value: boolean;
    onChange: (v: boolean) => void;
    testID?: string;
};

async function openTerms() {
    if (process.env.EXPO_OS === 'web') {
        if (typeof window !== 'undefined') window.open(TERMS_AND_CONDITIONS_URL, '_blank');
        return;
    }
    await openBrowserAsync(TERMS_AND_CONDITIONS_URL, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
    });
}

export function TermsAcceptanceCheckbox({ value, onChange, testID }: Props) {
    return (
        <TouchableOpacity
            testID={testID}
            activeOpacity={0.85}
            onPress={() => onChange(!value)}
            style={styles.container}
        >
            <View
                style={[
                    styles.box,
                    {
                        borderColor: value ? THEME_COLORS[500] : '#cbd5e1',
                        backgroundColor: value ? THEME_COLORS[500] : '#ffffff',
                    },
                ]}
            >
                {value ? <Feather name="check" size={14} color="#ffffff" /> : null}
            </View>
            <Text style={styles.label}>
                I agree to the{' '}
                <Text style={styles.link} onPress={openTerms}>
                    Terms & Conditions
                </Text>
            </Text>
        </TouchableOpacity>
    );
}

export default TermsAcceptanceCheckbox;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 4,
    },
    box: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        flex: 1,
        fontSize: 14,
        color: '#0f172a',
        lineHeight: 20,
    },
    link: {
        color: ACCENT_COLORS.finhite_blue,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
});
