import React from 'react';
import { View } from 'react-native';
import { type Control } from 'react-hook-form';

import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { AddressFields, isAddressFieldsValid } from '@/components/auth/registration/address-fields';

import type { AddMemberFormValues } from '../types';

type Props = {
    control: Control<AddMemberFormValues>;
    eyebrow: string;
    setValue: (name: string, value: any) => void;
    getValues: () => AddMemberFormValues;
};

export function StepAddress({ control, eyebrow, setValue, getValues }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Where do they live?"
                    subtitle="Required for investments. This will be set as their primary address."
                />
            </View>

            <AddressFields
                control={control as any}
                namePrefix="address"
                getFormValue={() => (getValues() as any).address}
                setFormValue={setValue}
            />
        </View>
    );
}

export function isStepAddressValid(values: AddMemberFormValues): boolean {
    return isAddressFieldsValid((values as any).address);
}

export default StepAddress;
