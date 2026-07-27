import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';

import { FloatingLabelInput } from './floating-label-input';
import { SelectRow } from './select-row';
import { ADDRESS_NATURE } from '@/constants/menu';
import { getCountries, getStates } from '@/api/master-data';

export type AddressFieldValues = {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    country: string;
    countryCode: string;
    postalCode: string;
    natureOfAddress?: string;
};

type Props = {
    control: Control<any>;
    namePrefix?: string;
    getFormValue: () => AddressFieldValues | undefined;
    setFormValue: (name: string, value: any) => void;
};

export function AddressFields({ control, namePrefix = 'address', getFormValue, setFormValue }: Props) {
    const [countries, setCountries] = useState<any[]>([]);
    const [states, setStates] = useState<any[]>([]);

    useEffect(() => {
        getCountries().then((res) => setCountries(res?.countries || res || [])).catch(() => setCountries([]));
        getStates().then((res) => setStates(res?.states || res || [])).catch(() => setStates([]));
    }, []);

    const countryOptions = countries.map((c: any) => ({ name: c.name, value: c.name }));
    const stateOptions = states.map((s: any) => ({ name: s.name, value: s.name }));

    return (
        <View style={{ gap: 12 }}>
            <Controller
                control={control}
                name={`${namePrefix}.addressLine1`}
                render={({ field: { onChange, value, onBlur } }) => (
                    <FloatingLabelInput
                        label="Address Line 1"
                        value={value ?? ''}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder="Flat / House / Building"
                    />
                )}
            />

            <Controller
                control={control}
                name={`${namePrefix}.addressLine2`}
                render={({ field: { onChange, value, onBlur } }) => (
                    <FloatingLabelInput
                        label="Address Line 2 (Optional)"
                        value={value ?? ''}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder="Street / Locality"
                    />
                )}
            />

            <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                    <Controller
                        control={control}
                        name={`${namePrefix}.city`}
                        render={({ field: { onChange, value, onBlur } }) => (
                            <FloatingLabelInput
                                label="City"
                                value={value ?? ''}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder="Mumbai"
                            />
                        )}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Controller
                        control={control}
                        name={`${namePrefix}.postalCode`}
                        render={({ field: { onChange, value, onBlur } }) => (
                            <FloatingLabelInput
                                label="Postal Code"
                                value={value ?? ''}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                keyboardType="number-pad"
                                placeholder="400001"
                            />
                        )}
                    />
                </View>
            </View>

            <Controller
                control={control}
                name={`${namePrefix}.state`}
                render={({ field: { onChange, value } }) => (
                    <SelectRow
                        label="State"
                        options={stateOptions}
                        value={value ?? ''}
                        onChange={onChange}
                    />
                )}
            />

            <Controller
                control={control}
                name={`${namePrefix}.country`}
                render={({ field: { onChange, value } }) => (
                    <SelectRow
                        label="Country"
                        options={countryOptions}
                        value={value ?? ''}
                        onChange={(selected) => {
                            onChange(selected);
                            const found = countries.find((c: any) => c.name === selected);
                            if (found?.ansiCode) {
                                setFormValue(`${namePrefix}.countryCode`, found.ansiCode);
                            }
                        }}
                    />
                )}
            />

            <Controller
                control={control}
                name={`${namePrefix}.natureOfAddress`}
                render={({ field: { onChange, value } }) => (
                    <SelectRow
                        label="Nature of Address"
                        options={ADDRESS_NATURE}
                        value={value ?? ''}
                        onChange={onChange}
                    />
                )}
            />
        </View>
    );
}

export function isAddressFieldsValid(v?: AddressFieldValues): boolean {
    if (!v) return false;
    return (
        Boolean(v.addressLine1?.trim()) &&
        Boolean(v.city?.trim()) &&
        Boolean(v.state?.trim()) &&
        Boolean(v.country?.trim()) &&
        Boolean(v.countryCode?.trim()) &&
        Boolean(v.postalCode?.trim()) &&
        Boolean(v.natureOfAddress?.trim())
    );
}

export default AddressFields;
