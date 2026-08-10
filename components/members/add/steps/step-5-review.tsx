import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import * as SELECTION from '@/constants/select';
import { Text } from '@/components/ui/text';
import { SectionEyebrow } from '@/components/auth/registration/section-eyebrow';
import { StepIntro } from '@/components/auth/registration/step-intro';
import { THEME_COLORS } from '@/constants/theme';

import type { AddMemberFormValues } from '../types';

type StepKey =
    | 'personal'
    | 'personal-minor-only'
    | 'address'
    | 'identity'
    | 'finances'
    | 'bank'
    | 'guardian'
    | 'guardian-picker'
    | 'review';

type Props = {
    values: AddMemberFormValues;
    minor: boolean;
    recordOnly?: boolean;
    eyebrow: string;
    onEdit: (step: StepKey) => void;
};

export function Step5Review({ values, minor, recordOnly = false, eyebrow, onEdit }: Props) {
    const fullName = `${values.firstName ?? ''} ${values.lastName ?? ''}`.trim() || '—';
    const birthday = formatDate(values.birthday);
    const genderLabel = genderText(values.gender);

    if (recordOnly) {
        return (
            <View style={{ gap: 20 }}>
                <View style={{ gap: 8 }}>
                    <SectionEyebrow tone="last">{eyebrow}</SectionEyebrow>
                    <StepIntro
                        title="Ready to track them?"
                        subtitle="No KYC will be created. Investments will run through the chosen guardian."
                    />
                </View>

                <ReviewCard title="Minor" onEdit={() => onEdit('personal-minor-only')}>
                    <ReviewRow label="Name" value={fullName} />
                    <ReviewRow label="Birthday" value={birthday} />
                    <ReviewRow label="Gender" value={genderLabel} />
                </ReviewCard>

                <ReviewCard title="Guardian (Bank & KYC)" onEdit={() => onEdit('guardian-picker')}>
                    <ReviewRow label="Name" value={values.guardianDisplayName || '—'} />
                </ReviewCard>
            </View>
        );
    }

    return (
        <View style={{ gap: 20 }}>
            <View style={{ gap: 8 }}>
                <SectionEyebrow tone="last">{eyebrow}</SectionEyebrow>
                <StepIntro
                    title="Ready to add them?"
                    subtitle="Review the details — tap any section to edit."
                />
            </View>

            <ReviewCard title="Personal & Contact" onEdit={() => onEdit('personal')}>
                <ReviewRow label="Name" value={fullName} />
                <ReviewRow label="Birthday" value={birthday} />
                <ReviewRow label="Gender" value={genderLabel} />
                <ReviewRow label="Email" value={values.email || '—'} />
                <ReviewRow label="Mobile" value={values.mobileNumber ? `+91 ${values.mobileNumber}` : '—'} />
            </ReviewCard>

            <ReviewCard title="Primary Address" onEdit={() => onEdit('address')}>
                <ReviewRow label="Line 1" value={values.address?.addressLine1 || '—'} />
                {values.address?.addressLine2 ? (
                    <ReviewRow label="Line 2" value={values.address.addressLine2} />
                ) : null}
                <ReviewRow label="City" value={values.address?.city || '—'} />
                <ReviewRow label="State" value={values.address?.state || '—'} />
                <ReviewRow label="Postal" value={values.address?.postalCode || '—'} />
                <ReviewRow label="Country" value={values.address?.country || '—'} />
            </ReviewCard>

            <ReviewCard title="Identity" onEdit={() => onEdit('identity')}>
                <ReviewRow label="PAN" value={values.pan || '—'} />
                <ReviewRow label="Aadhaar (last 4)" value={values.aadhaarLastFour || '—'} />
            </ReviewCard>

            {minor ? (
                <ReviewCard title="Guardian" onEdit={() => onEdit('guardian')}>
                    <ReviewRow label="Name" value={values.nominee?.name || '—'} />
                    <ReviewRow label="PAN" value={values.nominee?.pan || '—'} />
                    <ReviewRow
                        label="Relationship"
                        value={optionLabel(SELECTION.RELATIONSHIP_OPTIONS, values.nominee?.relationship)}
                    />
                    <ReviewRow label="Birthday" value={formatDate(values.nominee?.dateOfBirth)} />
                </ReviewCard>
            ) : (
                <>
                    <ReviewCard title="Financial Profile" onEdit={() => onEdit('finances')}>
                        <ReviewRow
                            label="Employment"
                            value={optionLabel(SELECTION.EMPLOYMENT_STATUS_OPTIONS, values.employmentStatus)}
                        />
                        <ReviewRow
                            label="Occupation"
                            value={optionLabel(SELECTION.OCCUPATION_OPTIONS, values.occupation)}
                        />
                        <ReviewRow
                            label="Wealth source"
                            value={optionLabel(SELECTION.WEALTH_SOURCE_OPTIONS, values.wealthSource)}
                        />
                        <ReviewRow
                            label="Annual income"
                            value={optionLabel(SELECTION.INCOME_SLAB_OPTIONS, values.annualIncome)}
                        />
                        <ReviewRow
                            label="Politically exposed"
                            value={values.politicallyExposed === SELECTION.POLITICALLY_EXPOSED.PEP_EXPOSED ? 'Yes' : 'No'}
                        />
                    </ReviewCard>

                    <ReviewCard title="Primary Bank" onEdit={() => onEdit('bank')}>
                        <ReviewRow label="Bank" value={values.bank?.bankName || '—'} />
                        <ReviewRow label="Branch" value={values.bank?.branchName || '—'} />
                        <ReviewRow label="IFSC" value={values.bank?.ifscCode || '—'} />
                        <ReviewRow label="Account" value={maskAccount(values.bank?.accountNumber)} />
                        <ReviewRow label="Holder" value={values.bank?.primaryAccountHolderName || '—'} />
                    </ReviewCard>
                </>
            )}
        </View>
    );
}

function ReviewCard({
    title,
    onEdit,
    children,
}: {
    title: string;
    onEdit: () => void;
    children: React.ReactNode;
}) {
    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text className="text-sm font-bold text-gray-900">{title}</Text>
                <Pressable onPress={onEdit} hitSlop={8}>
                    <Text style={styles.editLink}>Edit</Text>
                </Pressable>
            </View>
            <View style={{ gap: 6 }}>{children}</View>
        </View>
    );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
    return (
        <View style={styles.row}>
            <Text className="text-xs text-gray-500">{label}</Text>
            <Text className="text-sm font-semibold text-gray-900" style={{ flexShrink: 1, textAlign: 'right' }}>
                {value}
            </Text>
        </View>
    );
}

function optionLabel(opts: { name: string; value: string }[], value?: string): string {
    if (!value) return '—';
    return opts.find((o) => o.value === value)?.name ?? value;
}

function formatDate(iso?: string): string {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function genderText(g?: string): string {
    switch (g) {
        case 'male': return 'Male';
        case 'female': return 'Female';
        case 'other': return 'Other';
        case 'transgender': return 'Other';
        default: return '—';
    }
}

function maskAccount(n?: string): string {
    if (!n) return '—';
    if (n.length <= 4) return n;
    return `•••• ${n.slice(-4)}`;
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderRadius: 14,
        padding: 14,
        gap: 10,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    editLink: {
        color: THEME_COLORS[500],
        fontSize: 13,
        fontWeight: '700',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 12,
    },
});

export default Step5Review;
