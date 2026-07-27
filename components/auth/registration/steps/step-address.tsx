import React from 'react';
import { View } from 'react-native';
import { type Control } from 'react-hook-form';
import type { RegisterObj } from '@/types/auth';

import { SectionEyebrow } from '../section-eyebrow';
import { StepIntro } from '../step-intro';
import { AddressFields, isAddressFieldsValid } from '../address-fields';

type Props = {
    control: Control<RegisterObj>;
    setValue: (name: string, value: any) => void;
    getValues: () => RegisterObj;
};

export function StepAddress({ control, setValue, getValues }: Props) {
    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow>REGISTRATION · ADDRESS</SectionEyebrow>
                <StepIntro
                    title="Where should we send communications?"
                    subtitle="Required for investments. This becomes your primary address on file."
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

export function isStepAddressValid(values: RegisterObj): boolean {
    return isAddressFieldsValid((values as any).address);
}

export default StepAddress;
