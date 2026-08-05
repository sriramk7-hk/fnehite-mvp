import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { Surface } from '@/components/ui/surface';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { useMutation } from '@tanstack/react-query';
import { createGoal } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { useMessage } from '@/context/MessageContext';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { useGoalsStore } from '@/stores/goalsStore';
import constants from '@/constants/constants';
import { GOAL_CATEGORIES } from '@/data/goals';
import { computeGoalPlan, formatRupees } from '@/utils/goal-projection';

interface GoalFormData {
    category: string;
    goalName: string;
    targetAmount: string;
    targetYear: string;
    existingSavings: string;
    expectedInflation: string;
    expectedReturn: string;
}

const stripCommas = (s: string) => (s || '').replace(/,/g, '').trim();
const parseNumber = (s: string) => {
    const n = parseFloat(stripCommas(s));
    return Number.isFinite(n) ? n : 0;
};

const currentYear = new Date().getFullYear();

export function AddMemberGoal() {
    const [step, setStep] = useState<1 | 2 | 3>(1);

    const params = useLocalSearchParams<{ category?: string }>();
    const draftGoal = useGoalsStore(s => s.draftGoal);
    const setDraftGoal = useGoalsStore(s => s.setDraftGoal);
    const setPreselectedGoalIdForInvestment = useGoalsStore(s => s.setPreselectedGoalIdForInvestment);
    const clearDraft = useGoalsStore(s => s.clearDraft);

    const { control, handleSubmit, setValue, watch, reset } = useForm<GoalFormData>({
        defaultValues: {
            category: (params?.category as string) || draftGoal?.category || 'higher_education',
            goalName: draftGoal?.goalName || '',
            targetAmount: draftGoal?.targetAmount || '',
            targetYear: draftGoal?.targetYear || String(currentYear + 15),
            existingSavings: draftGoal?.existingSavings || '',
            expectedInflation: draftGoal?.expectedInflation || '8',
            expectedReturn: draftGoal?.expectedReturn || '12',
        },
    });

    useEffect(() => {
        if (params?.category) setValue('category', String(params.category));
    }, [params?.category]);

    const values = watch();
    const currentMember = useMembersStore(s => s.currentMember);
    const { showMessage } = useMessage();
    const router = useRouter();

    const memberFirstName = useMemo(() => currentMember?.name?.split(' ')[0] || 'them', [currentMember]);

    const goToStep = (n: 1 | 2 | 3) => {
        // Persist a draft so a hot reload / navigation round-trip keeps values.
        setDraftGoal({
            category: values.category,
            goalName: values.goalName,
            targetAmount: values.targetAmount,
            targetYear: values.targetYear,
            existingSavings: values.existingSavings,
            expectedInflation: values.expectedInflation,
            expectedReturn: values.expectedReturn,
        });
        setStep(n);
    };

    const createMutation = useMutation({
        mutationFn: createGoal,
        onError: (err: any) => {
            showMessage({ type: 'error', message: err?.message || 'Failed to create goal' });
        },
    });

    const proceedWithInvestment = async (mode: 'sip' | 'lumpsum') => {
        if (!currentMember?.id) {
            showMessage({ type: 'error', message: 'Select a member first.' });
            return;
        }
        if (!values.goalName || !values.targetAmount || !values.targetYear) {
            showMessage({ type: 'error', message: 'Please complete goal details first.' });
            setStep(2);
            return;
        }
        try {
            const year = parseInt(values.targetYear, 10);
            const resp = await createMutation.mutateAsync({
                investorId: currentMember.id,
                goalName: values.goalName,
                goalCategory: values.category,
                targetAmount: parseNumber(values.targetAmount),
                targetDate: new Date(year, 11, 31).toISOString(),
                existingSavings: parseNumber(values.existingSavings),
                expectedInflation: parseNumber(values.expectedInflation),
                expectedReturn: parseNumber(values.expectedReturn),
            });
            const newGoalId = resp?.goal?._id || resp?.goal?.goalId;
            if (!newGoalId) {
                showMessage({ type: 'error', message: 'Goal created but ID missing.' });
                return;
            }
            // Wipe the create-goal draft first, then set the preselection.
            // Reversed vs. the obvious order to defend against a future call to `clear()`
            // (which nulls both fields) landing here by accident.
            clearDraft();
            setPreselectedGoalIdForInvestment(String(newGoalId));
            router.replace('/(investment)/select-fund');
        } catch {
            /* error toast already shown */
        }
    };

    const category = values.category;
    const selectedCategory = GOAL_CATEGORIES.find(c => c.key === category) || GOAL_CATEGORIES[0];

    return (
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 60 }}>
            <ProgressPill step={step} />
            {step === 1 && (
                <StepType
                    control={control}
                    setValue={setValue}
                    memberFirstName={memberFirstName}
                    onNext={() => goToStep(2)}
                />
            )}
            {step === 2 && (
                <StepDetails
                    control={control}
                    heading={selectedCategory.label}
                    onBack={() => setStep(1)}
                    onNext={() => goToStep(3)}
                />
            )}
            {step === 3 && (
                <StepPlan
                    values={values}
                    heading={selectedCategory.label}
                    onBack={() => setStep(2)}
                    onCustomise={() => setStep(2)}
                    onStartSIP={() => proceedWithInvestment('sip')}
                    onStartLumpsum={() => proceedWithInvestment('lumpsum')}
                    isBusy={createMutation.isPending}
                />
            )}
        </ScrollView>
    );
}

/* -----------------------------------------------------------
   Progress pill (1 / 3 · 2 / 3 · 3 / 3)
   ----------------------------------------------------------- */
function ProgressPill({ step }: { step: 1 | 2 | 3 }) {
    const pct = step === 1 ? 33 : step === 2 ? 66 : 100;
    return (
        <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${pct}%` }]} />
            </View>
            <Text style={styles.progressLabel}>Step {step} / 3</Text>
        </View>
    );
}

/* -----------------------------------------------------------
   Step 1 — Type
   ----------------------------------------------------------- */
function StepType({
    control,
    setValue,
    memberFirstName,
    onNext,
}: {
    control: any;
    setValue: any;
    memberFirstName: string;
    onNext: () => void;
}) {
    return (
        <Surface style={styles.card}>
            <VStack space="md">
                <VStack space="xs">
                    <Text style={styles.title}>New dream for {memberFirstName}</Text>
                    <Text style={styles.subtitle}>What are you dreaming of?</Text>
                </VStack>

                <Controller
                    control={control}
                    name="category"
                    render={({ field: { value, onChange } }) => (
                        <>
                            <View style={styles.grid}>
                                {GOAL_CATEGORIES.map(cat => {
                                    const active = value === cat.key;
                                    return (
                                        <Pressable
                                            key={cat.key}
                                            onPress={() => onChange(cat.key)}
                                            style={[
                                                styles.categoryCard,
                                                active && styles.categoryCardActive,
                                                cat.key === 'custom' && !active && styles.categoryCardDashed,
                                            ]}
                                        >
                                            <Text style={styles.categoryEmoji}>{cat.icon}</Text>
                                            <Text style={styles.categoryText}>{cat.label}</Text>
                                        </Pressable>
                                    );
                                })}
                            </View>
                            <Button size="lg" onPress={onNext} isDisabled={!value} className="rounded-full">
                                <ButtonText>Continue</ButtonText>
                            </Button>
                        </>
                    )}
                />
            </VStack>
        </Surface>
    );
}

/* -----------------------------------------------------------
   Step 2 — Details
   ----------------------------------------------------------- */
function StepDetails({
    control,
    heading,
    onBack,
    onNext,
}: {
    control: any;
    heading: string;
    onBack: () => void;
    onNext: () => void;
}) {
    return (
        <Surface style={styles.card}>
            <VStack space="lg">
                <Text style={styles.title}>{heading}</Text>

                <Controller
                    control={control}
                    name="goalName"
                    render={({ field: { value, onChange, onBlur } }) => (
                        <FloatingLabelInput
                            label="Goal name"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder="e.g., Aarav's Engineering Degree"
                        />
                    )}
                />

                <HStack space="md">
                    <View style={{ flex: 1 }}>
                        <Controller
                            control={control}
                            name="targetAmount"
                            render={({ field: { value, onChange, onBlur } }) => (
                                <FloatingLabelInput
                                    label="Target amount"
                                    value={value}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    placeholder="25,00,000"
                                    keyboardType="numeric"
                                />
                            )}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Controller
                            control={control}
                            name="targetYear"
                            render={({ field: { value, onChange, onBlur } }) => (
                                <FloatingLabelInput
                                    label="Target year"
                                    value={value}
                                    onChangeText={(t) => onChange(t.replace(/[^0-9]/g, '').slice(0, 4))}
                                    onBlur={onBlur}
                                    placeholder={String(currentYear + 10)}
                                    keyboardType="numeric"
                                />
                            )}
                        />
                    </View>
                </HStack>

                <Controller
                    control={control}
                    name="existingSavings"
                    render={({ field: { value, onChange, onBlur } }) => (
                        <FloatingLabelInput
                            label="Existing savings (optional)"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder="4,80,000"
                            keyboardType="numeric"
                        />
                    )}
                />

                <View style={styles.divider} />

                <HStack className="items-center" space="sm">
                    <Text style={styles.assumptionsTitle}>Assumptions</Text>
                    <View style={styles.pillMuted}><Text style={styles.pillMutedText}>Pre-filled, editable</Text></View>
                </HStack>

                <HStack space="md">
                    <View style={{ flex: 1 }}>
                        <Controller
                            control={control}
                            name="expectedInflation"
                            render={({ field: { value, onChange, onBlur } }) => (
                                <FloatingLabelInput
                                    label="Expected inflation (%)"
                                    value={value}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    keyboardType="numeric"
                                />
                            )}
                        />
                        <Text style={styles.helperText}>Per year (India: usually 6–10%)</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Controller
                            control={control}
                            name="expectedReturn"
                            render={({ field: { value, onChange, onBlur } }) => (
                                <FloatingLabelInput
                                    label="Expected return (%)"
                                    value={value}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    keyboardType="numeric"
                                />
                            )}
                        />
                        <Text style={styles.helperText}>Per year (long-term equity)</Text>
                    </View>
                </HStack>

                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>
                        These help us estimate a plan. You can keep the defaults — most parents do.
                    </Text>
                </View>

                <HStack space="md" className="mt-2">
                    <Button variant="outline" className="flex-1 rounded-full" onPress={onBack}>
                        <ButtonText>Back</ButtonText>
                    </Button>
                    <Button className="flex-1 rounded-full" onPress={onNext}>
                        <ButtonText>See My Plan</ButtonText>
                    </Button>
                </HStack>
            </VStack>
        </Surface>
    );
}

/* -----------------------------------------------------------
   Step 3 — Plan
   ----------------------------------------------------------- */
function StepPlan({
    values,
    heading,
    onBack,
    onCustomise,
    onStartSIP,
    onStartLumpsum,
    isBusy,
}: {
    values: GoalFormData;
    heading: string;
    onBack: () => void;
    onCustomise: () => void;
    onStartSIP: () => void;
    onStartLumpsum: () => void;
    isBusy: boolean;
}) {
    const plan = useMemo(
        () =>
            computeGoalPlan({
                targetAmount: parseNumber(values.targetAmount),
                targetYear: parseInt(values.targetYear, 10) || currentYear + 10,
                existingSavings: parseNumber(values.existingSavings),
                expectedInflation: parseNumber(values.expectedInflation) || 8,
                expectedReturn: parseNumber(values.expectedReturn) || 12,
            }),
        [values.targetAmount, values.targetYear, values.existingSavings, values.expectedInflation, values.expectedReturn]
    );

    const year = parseInt(values.targetYear, 10) || currentYear + 10;

    return (
        <VStack space="lg" style={{ paddingHorizontal: 4 }}>
            <Text style={[styles.title, { paddingHorizontal: 16 }]}>{heading} · Your plan</Text>

            <LinearGradient
                colors={['#40309B', '#5A46C6', '#7B62E8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.planHero}
            >
                <Text style={styles.planHeroCaption}>
                    To reach {formatRupees(parseNumber(values.targetAmount))} by {year}, consider investing
                </Text>
                <Text style={styles.planHeroAmount}>{formatRupees(plan.monthlySIP)}</Text>
                <Text style={styles.planHeroCaption}>every month</Text>

                <HStack space="md" className="mt-4">
                    <View style={styles.planMini}>
                        <Text style={styles.planMiniLabel}>One-time boost</Text>
                        <Text style={styles.planMiniValue}>{formatRupees(plan.oneTimeBoost)}</Text>
                    </View>
                    <View style={styles.planMini}>
                        <Text style={styles.planMiniLabel}>Projected value*</Text>
                        <Text style={styles.planMiniValue}>{formatRupees(plan.projectedValue)}</Text>
                    </View>
                </HStack>
            </LinearGradient>

            <Surface style={styles.card}>
                <Text style={styles.chartTitle}>Estimated growth</Text>
                <GrowthChart series={plan.series} />
                <Text style={styles.chartLegend}>— Estimated value      ┄ Amount invested</Text>
            </Surface>

            <Text style={styles.disclaimer}>
                *Projections are estimates. Mutual fund investments are market-linked; returns are not guaranteed
                and past performance does not predict future results.
            </Text>

            <Button size="lg" onPress={onStartSIP} isDisabled={isBusy}>
                {isBusy && <ButtonSpinner />}
                <ButtonText>Start Monthly Investment</ButtonText>
            </Button>
            <Button size="lg" variant="outline" onPress={onStartLumpsum} isDisabled={isBusy}>
                <ButtonText>Make One-Time Investment</ButtonText>
            </Button>
            <Pressable onPress={onCustomise} style={styles.ghostBtn}>
                <Text style={styles.ghostBtnText}>Customise Plan</Text>
            </Pressable>
            <Pressable onPress={onBack} style={styles.ghostBtn}>
                <Text style={styles.ghostBtnText}>Back</Text>
            </Pressable>
        </VStack>
    );
}

/* -----------------------------------------------------------
   Growth chart (SVG polyline, no chart lib)
   ----------------------------------------------------------- */
function GrowthChart({ series }: { series: { invested: number; value: number }[] }) {
    if (!series.length) return null;
    const W = 320;
    const H = 110;
    const PAD = 4;
    const max = Math.max(...series.map(s => s.value), 1);

    const pointToXY = (i: number, v: number) => {
        const x = PAD + (i / (series.length - 1 || 1)) * (W - PAD * 2);
        const y = H - PAD - (v / max) * (H - PAD * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
    };

    const valuePath = series.map((s, i) => `${i === 0 ? 'M' : 'L'} ${pointToXY(i, s.value)}`).join(' ');
    const investedPath = series.map((s, i) => `${i === 0 ? 'M' : 'L'} ${pointToXY(i, s.invested)}`).join(' ');
    const areaPath = `${valuePath} L ${W - PAD},${H - PAD} L ${PAD},${H - PAD} Z`;

    return (
        <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H}>
            <Defs>
                <SvgLinearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor="#1E9C6A" stopOpacity="0.25" />
                    <Stop offset="1" stopColor="#1E9C6A" stopOpacity="0" />
                </SvgLinearGradient>
            </Defs>
            <Path d={areaPath} fill="url(#areaGrad)" />
            <Path d={valuePath} stroke="#1E9C6A" strokeWidth={2.4} fill="none" strokeLinecap="round" />
            <Path d={investedPath} stroke="#7A7591" strokeWidth={1.6} strokeDasharray="4 5" fill="none" />
        </Svg>
    );
}

const styles = StyleSheet.create({
    progressWrap: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12, gap: 6 },
    progressTrack: { height: 5, borderRadius: 999, backgroundColor: '#EBE3D4' },
    progressFill: { height: 5, borderRadius: 999, backgroundColor: '#40309B' },
    progressLabel: { fontSize: 11, fontWeight: '700', color: '#7A7591', letterSpacing: 1 },

    card: { borderRadius: 20, padding: 18, backgroundColor: '#FFFFFF' },
    title: { fontSize: 22, fontWeight: '800', color: '#231F3D' },
    subtitle: { fontSize: 14, color: '#7A7591' },

    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, columnGap: 12 },
    categoryCard: {
        width: '48%',
        aspectRatio: 1.35,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 8,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#EBE3D4',
    },
    categoryCardActive: {
        borderColor: '#40309B',
        backgroundColor: '#EDE9FB',
    },
    categoryCardDashed: {
        borderStyle: 'dashed',
    },
    categoryEmoji: { fontSize: 28, lineHeight: 34 },
    categoryText: { marginTop: 8, fontSize: 13, fontWeight: '700', color: '#231F3D', textAlign: 'center' },

    helperText: { fontSize: 11, color: '#7A7591', marginTop: 4, marginLeft: 4 },

    divider: { height: 1, backgroundColor: '#EBE3D4', marginVertical: 4 },
    assumptionsTitle: { fontSize: 14, fontWeight: '800', color: '#231F3D' },
    pillMuted: {
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 999,
        backgroundColor: '#F4EFE5',
    },
    pillMutedText: { fontSize: 11, color: '#7A7591', fontWeight: '600' },
    infoBox: {
        padding: 14,
        borderRadius: 14,
        backgroundColor: '#F4EFE5',
    },
    infoText: { fontSize: 12, lineHeight: 18, color: '#4A4663' },

    planHero: {
        padding: 22,
        borderRadius: 20,
        marginHorizontal: 4,
    },
    planHeroCaption: { color: 'rgba(255,255,255,0.9)', fontSize: 12.5 },
    planHeroAmount: { color: '#FFFFFF', fontSize: 36, fontWeight: '800', marginTop: 6 },
    planMini: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.14)',
        borderRadius: 14,
        padding: 12,
    },
    planMiniLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 11 },
    planMiniValue: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginTop: 2 },

    chartTitle: { fontSize: 13, fontWeight: '800', color: '#231F3D' },
    chartLegend: { fontSize: 10, color: '#7A7591', marginTop: 6 },
    disclaimer: { fontSize: 12, color: '#7A7591', paddingHorizontal: 4 },

    ghostBtn: { alignItems: 'center', paddingVertical: 10 },
    ghostBtnText: { color: '#40309B', fontSize: 14, fontWeight: '600' },
});
