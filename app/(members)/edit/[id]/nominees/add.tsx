import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, ChevronDown } from 'lucide-react-native';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { BackHeader } from '@/components/ui/back-header';
import {
  Actionsheet, ActionsheetBackdrop, ActionsheetContent,
  ActionsheetDragIndicator, ActionsheetDragIndicatorWrapper,
  ActionsheetItem, ActionsheetItemText, ActionsheetScrollView,
} from '@/components/ui/actionsheet';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { NativeDatePicker } from '@/components/native-date-picker';
import { RELATIONSHIP_OPTIONS } from '@/constants/select';
import { addNominee, updateNominee, getNomineesByMember, memberKeys, type Nominee } from '@/api/member';
import { useMessage } from '@/context/MessageContext';
import { THEME_COLORS } from '@/constants/theme';

const ID_TYPE_OPTIONS = [
  { name: 'Aadhaar', value: 'aadhaar' },
  { name: 'PAN', value: 'pan' },
  { name: 'Passport', value: 'passport' },
  { name: 'Voter ID', value: 'voter_id' },
  { name: 'Driving License', value: 'driving_license' },
];

type SheetKey = 'relationship' | 'idType' | null;

type FormValues = {
  name: string;
  relationship: string;
  dateOfBirth: Date | null;
  pan: string;
  email: string;
  mobileNumber: string;
  idType: string;
  addressSameAsSelf: boolean;
  guardianName: string;
  guardianPan: string;
  slot: 1 | 2 | 3 | null;
  allocationPercentage: string;
};

function computeIsMinor(dob: Date | null): boolean {
  if (!dob) return false;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const md = today.getMonth() - dob.getMonth();
  if (md < 0 || (md === 0 && today.getDate() < dob.getDate())) age -= 1;
  return age < 18;
}

function Checkbox({ value, onValueChange, label }: { value: boolean; onValueChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable onPress={() => onValueChange(!value)} style={styles.checkboxRow}>
      <View style={[styles.checkbox, value && styles.checkboxChecked]}>
        {value ? <Check size={14} color="#fff" /> : null}
      </View>
      <Text style={styles.checkboxLabel}>{label}</Text>
    </Pressable>
  );
}

function PickerField({
  label,
  value,
  placeholder,
  onPress,
  disabled,
}: {
  label: string;
  value: string;
  placeholder: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable onPress={disabled ? undefined : onPress} disabled={disabled}>
      <View style={[styles.pickerShell, disabled && { opacity: 0.6 }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.pickerLabel}>{label}</Text>
          <Text style={value ? styles.pickerValue : styles.pickerPlaceholder}>
            {value || placeholder}
          </Text>
        </View>
        <ChevronDown size={16} color="#94a3b8" />
      </View>
    </Pressable>
  );
}

function DateField({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string;
  value: Date | null;
  onChange: (d: Date) => void;
  disabled?: boolean;
}) {
  return (
    <View style={[styles.pickerShell, disabled && { opacity: 0.6 }]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.pickerLabel}>{label}</Text>
        <NativeDatePicker
          value={value ?? undefined}
          onChange={disabled ? () => { } : onChange}
          placeholder="Select date"
          style={styles.datePickerInner}
          textStyle={styles.datePickerText}
        />
      </View>
    </View>
  );
}

function SlotChip({
  n,
  selected,
  disabled,
  onPress,
}: {
  n: 1 | 2 | 3;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.slotChip,
        selected && styles.slotChipSelected,
        disabled && styles.slotChipDisabled,
      ]}
    >
      <Text style={[styles.slotChipText, selected && styles.slotChipTextSelected]}>
        Slot {n}
      </Text>
    </Pressable>
  );
}

export default function AddNomineeScreen() {
  const router = useRouter();
  const { id, nomineeId } = useLocalSearchParams<{ id: string; nomineeId?: string }>();
  const memberId = id as string;
  const editingNomineeId = (nomineeId as string) || null;
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();
  const [sheet, setSheet] = React.useState<SheetKey>(null);

  const nomineesQuery = useQuery({
    queryKey: memberKeys.nominees(memberId),
    queryFn: () => getNomineesByMember(memberId),
    enabled: !!memberId,
  });

  const nominees = nomineesQuery.data?.nominees ?? [];
  const existingNominee: Nominee | undefined = editingNomineeId
    ? nominees.find((n) => n._id === editingNomineeId)
    : undefined;

  const activeAssignedSlots = useMemo(() => {
    const set = new Set<number>();
    nominees.forEach((n) => {
      if (n.isActive && n.slot && n._id !== editingNomineeId) set.add(n.slot);
    });
    return set;
  }, [nominees, editingNomineeId]);

  const { control, handleSubmit, watch, reset, setValue } = useForm<FormValues>({
    defaultValues: {
      name: '',
      relationship: '',
      dateOfBirth: null,
      pan: '',
      email: '',
      mobileNumber: '',
      idType: '',
      addressSameAsSelf: true,
      guardianName: '',
      guardianPan: '',
      slot: null,
      allocationPercentage: '',
    },
  });

  React.useEffect(() => {
    if (!existingNominee) return;
    reset({
      name: existingNominee.name ?? '',
      relationship: existingNominee.relationship ?? '',
      dateOfBirth: existingNominee.dateOfBirth ? new Date(existingNominee.dateOfBirth) : null,
      pan: existingNominee.pan ?? '',
      email: existingNominee.email ?? '',
      mobileNumber: existingNominee.mobileNumber ?? '',
      idType: existingNominee.idType ?? '',
      addressSameAsSelf: existingNominee.addressSameAsSelf ?? true,
      guardianName: existingNominee.guardianName ?? '',
      guardianPan: existingNominee.guardianPan ?? '',
      slot: existingNominee.slot ?? null,
      allocationPercentage:
        existingNominee.allocationPercentage != null ? String(existingNominee.allocationPercentage) : '',
    });
  }, [existingNominee, reset]);

  const dob = watch('dateOfBirth');
  const relationship = watch('relationship');
  const idType = watch('idType');
  const isMinor = computeIsMinor(dob);
  const currentSlot = watch('slot');
  const currentAllocation = Number(watch('allocationPercentage') || 0);

  const activeAllocationSum = useMemo(() => {
    let sum = 0;
    nominees.forEach((n) => {
      if (!n.isActive || !n.slot || n.allocationPercentage == null) return;
      if (editingNomineeId && n._id === editingNomineeId) return;
      if (currentSlot && n.slot === currentSlot) return;
      sum += n.allocationPercentage;
    });
    return sum + (Number.isFinite(currentAllocation) ? currentAllocation : 0);
  }, [nominees, editingNomineeId, currentSlot, currentAllocation]);

  const mutation = useMutation({
    mutationFn: async (data: FormValues) => {
      if (!data.dateOfBirth) throw new Error('Please provide a date of birth.');
      const derivedMinor = computeIsMinor(data.dateOfBirth);
      const isoDob = data.dateOfBirth.toISOString().split('T')[0];

      if (editingNomineeId) {
        return updateNominee(editingNomineeId, {
          slot: data.slot ?? undefined,
          allocationPercentage: Number(data.allocationPercentage),
          email: data.email || undefined,
          mobileNumber: data.mobileNumber || undefined,
        });
      }

      return addNominee({
        memberId,
        name: data.name.trim(),
        relationship: data.relationship,
        dateOfBirth: isoDob,
        pan: derivedMinor ? undefined : data.pan.trim().toUpperCase(),
        email: data.email.trim() || undefined,
        mobileNumber: data.mobileNumber.trim() || undefined,
        idType: data.idType || undefined,
        addressSameAsSelf: data.addressSameAsSelf,
        guardianName: derivedMinor ? data.guardianName.trim() : undefined,
        guardianPan: derivedMinor ? data.guardianPan.trim().toUpperCase() : undefined,
        slot: data.slot as 1 | 2 | 3,
        allocationPercentage: Number(data.allocationPercentage),
      });
    },
    onSuccess: () => {
      showMessage({ message: editingNomineeId ? 'Nominee updated' : 'Nominee added', type: 'success' });
      queryClient.invalidateQueries({ queryKey: memberKeys.all });
      queryClient.invalidateQueries({ queryKey: memberKeys.nominees(memberId) });
      router.back();
    },
    onError: (error: any) => {
      showMessage({ message: error.message || 'Failed to save nominee', type: 'error' });
    },
  });

  const onSubmit = (data: FormValues) => {
    if (!editingNomineeId) {
      if (!data.name.trim()) return showMessage({ message: 'Nominee name is required.', type: 'error' });
      if (!data.relationship) return showMessage({ message: 'Please select a relationship.', type: 'error' });
      if (!data.dateOfBirth) return showMessage({ message: 'Please select a date of birth.', type: 'error' });
      const derivedMinor = computeIsMinor(data.dateOfBirth);
      if (derivedMinor) {
        if (!data.guardianName.trim() || !data.guardianPan.trim()) {
          return showMessage({ message: 'Guardian name and PAN are required for a minor.', type: 'error' });
        }
      } else if (!data.pan.trim()) {
        return showMessage({ message: 'PAN is required for an adult nominee.', type: 'error' });
      }
    }
    if (!data.slot) return showMessage({ message: 'Please pick a slot.', type: 'error' });
    const pct = Number(data.allocationPercentage);
    if (!Number.isFinite(pct) || pct < 1 || pct > 100) {
      return showMessage({ message: 'Allocation must be between 1 and 100.', type: 'error' });
    }
    if (activeAllocationSum !== 100) {
      return showMessage({
        message: `Total allocation across active nominees must equal 100. Current: ${activeAllocationSum}.`,
        type: 'error',
      });
    }
    mutation.mutate(data);
  };

  const relationshipLabel =
    RELATIONSHIP_OPTIONS.find((o) => o.value === relationship)?.name ?? '';
  const idTypeLabel = ID_TYPE_OPTIONS.find((o) => o.value === idType)?.name ?? '';
  const sheetOptions =
    sheet === 'relationship' ? RELATIONSHIP_OPTIONS : sheet === 'idType' ? ID_TYPE_OPTIONS : [];
  const sheetTitle =
    sheet === 'relationship' ? 'Select relationship' : sheet === 'idType' ? 'Select identity proof' : '';
  const sheetSelected = sheet === 'relationship' ? relationship : sheet === 'idType' ? idType : '';

  return (
    <ScreenLayout className="pb-24">
      <VStack space="lg">
        <BackHeader title={editingNomineeId ? 'Edit Nominee' : 'Add Nominee'} />

        <VStack space="xs">
          <Heading size="xl" style={styles.title}>
            {editingNomineeId ? 'Update nominee details' : 'Enter nominee details'}
          </Heading>
          <Text style={styles.subtitle}>You can add up to 3 nominees</Text>
        </VStack>

        <VStack space="md">
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <FloatingLabelInput
                label="Nominee's Name"
                placeholder="Enter full name"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                editable={!editingNomineeId}
              />
            )}
          />

          <PickerField
            label="Nominee is your"
            value={relationshipLabel}
            placeholder="Select relation"
            onPress={() => setSheet('relationship')}
            disabled={!!editingNomineeId}
          />

          <Controller
            control={control}
            name="dateOfBirth"
            render={({ field: { onChange, value } }) => (
              <DateField
                label="Date of Birth"
                value={value}
                onChange={onChange}
                disabled={!!editingNomineeId}
              />
            )}
          />
          {dob ? (
            <Text style={styles.helper}>{isMinor ? 'Nominee is a minor' : 'Nominee is an adult'}</Text>
          ) : null}

          {!isMinor && dob ? (
            <Controller
              control={control}
              name="pan"
              render={({ field: { onChange, onBlur, value } }) => (
                <FloatingLabelInput
                  label="Nominee's PAN"
                  placeholder="ABCDE1234F"
                  value={value}
                  onChangeText={(v) => onChange(v.toUpperCase())}
                  onBlur={onBlur}
                  autoCapitalize="characters"
                  maxLength={10}
                  editable={!editingNomineeId}
                />
              )}
            />
          ) : null}

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <FloatingLabelInput
                label="Nominee's Email"
                placeholder="nominee@example.com"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            )}
          />

          <Controller
            control={control}
            name="mobileNumber"
            render={({ field: { onChange, onBlur, value } }) => (
              <FloatingLabelInput
                label="Nominee's Mobile"
                placeholder="10-digit mobile"
                value={value}
                onChangeText={(v) => onChange(v.replace(/[^0-9]/g, '').slice(0, 10))}
                onBlur={onBlur}
                keyboardType="phone-pad"
                maxLength={10}
                leftSlot={<Text style={styles.prefix}>+91</Text>}
              />
            )}
          />

          <PickerField
            label="Identity Proof"
            value={idTypeLabel}
            placeholder="Select ID type"
            onPress={() => setSheet('idType')}
          />

          <Controller
            control={control}
            name="addressSameAsSelf"
            render={({ field: { onChange, value } }) => (
              <Checkbox
                value={value}
                onValueChange={onChange}
                label="Nominee's address is same as my own"
              />
            )}
          />

          {isMinor ? (
            <VStack space="md" className="mt-2 pt-3 border-t border-slate-100">
              <Controller
                control={control}
                name="guardianName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FloatingLabelInput
                    label="Guardian's Name"
                    placeholder="Enter guardian's full name"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!editingNomineeId}
                  />
                )}
              />
              <Controller
                control={control}
                name="guardianPan"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FloatingLabelInput
                    label="Guardian's PAN"
                    placeholder="ABCDE1234F"
                    value={value}
                    onChangeText={(v) => onChange(v.toUpperCase())}
                    onBlur={onBlur}
                    autoCapitalize="characters"
                    maxLength={10}
                    editable={!editingNomineeId}
                  />
                )}
              />
            </VStack>
          ) : null}

          <VStack space="xs" className="mt-2 pt-3 border-t border-slate-100">
            <Text style={styles.sectionLabel}>Nominee slot</Text>
            <Controller
              control={control}
              name="slot"
              render={({ field: { onChange, value } }) => (
                <HStack space="sm">
                  {[1, 2, 3].map((n) => (
                    <SlotChip
                      key={n}
                      n={n as 1 | 2 | 3}
                      selected={value === n}
                      disabled={activeAssignedSlots.has(n)}
                      onPress={() => onChange(n as 1 | 2 | 3)}
                    />
                  ))}
                </HStack>
              )}
            />
          </VStack>

          <Controller
            control={control}
            name="allocationPercentage"
            render={({ field: { onChange, onBlur, value } }) => (
              <FloatingLabelInput
                label="Allocation Percentage"
                placeholder="e.g. 100"
                value={value}
                onChangeText={(t) => onChange(t.replace(/[^0-9]/g, '').slice(0, 3))}
                onBlur={onBlur}
                keyboardType="number-pad"
                rightSlot={<Text style={styles.prefix}>%</Text>}
              />
            )}
          />
          <Text
            style={[
              styles.helper,
              activeAllocationSum === 100 ? { color: '#16a34a' } : { color: '#dc2626' },
            ]}
          >
            Active nominee allocation total: {activeAllocationSum}% (must equal 100%)
          </Text>

          <Button
            onPress={handleSubmit(onSubmit)}
            isDisabled={mutation.isPending || nomineesQuery.isLoading}
            className="mt-4 rounded-2xl h-14"
            style={{ backgroundColor: THEME_COLORS[500] }}
          >
            {mutation.isPending && <ButtonSpinner color="#fff" />}
            <ButtonText className="text-white font-bold text-lg">
              {editingNomineeId ? 'Save Changes' : 'Continue'}
            </ButtonText>
          </Button>
        </VStack>
      </VStack>

      <Actionsheet isOpen={sheet !== null} onClose={() => setSheet(null)}>
        <ActionsheetBackdrop />
        <ActionsheetContent scrollable={false} className="pb-8 bg-white rounded-t-3xl">
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <Text style={styles.sheetTitle}>{sheetTitle}</Text>
          <ActionsheetScrollView className="w-full">
            {sheetOptions.map((o) => {
              const isSelected = o.value === sheetSelected;
              return (
                <ActionsheetItem
                  key={o.value}
                  onPress={() => {
                    const key = sheet;
                    setSheet(null);
                    if (key === 'relationship') setValue('relationship', o.value);
                    if (key === 'idType') setValue('idType', o.value);
                  }}
                >
                  <ActionsheetItemText
                    className={isSelected ? 'font-bold' : ''}
                    style={{ color: isSelected ? THEME_COLORS[500] : '#0f172a' }}
                  >
                    {o.name}
                  </ActionsheetItemText>
                </ActionsheetItem>
              );
            })}
          </ActionsheetScrollView>
        </ActionsheetContent>
      </Actionsheet>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: { color: '#0f172a', fontWeight: '800' },
  subtitle: { color: '#94a3b8', fontSize: 13 },
  helper: { fontSize: 12, color: '#64748b', marginTop: -6 },
  prefix: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '700',
  },
  pickerShell: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pickerLabel: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  pickerValue: {
    fontSize: 16,
    color: '#111827',
    marginTop: 2,
  },
  pickerPlaceholder: {
    fontSize: 16,
    color: '#cbd5e1',
    marginTop: 2,
  },
  datePickerInner: {
    borderWidth: 0,
    padding: 0,
    paddingHorizontal: 0,
    paddingVertical: 0,
    backgroundColor: 'transparent',
    marginTop: 2,
  },
  datePickerText: {
    fontSize: 16,
    color: '#111827',
  },
  sectionLabel: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: THEME_COLORS[500],
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: THEME_COLORS[500],
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '600',
  },
  slotChip: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  slotChipSelected: {
    backgroundColor: THEME_COLORS[500],
    borderColor: THEME_COLORS[500],
  },
  slotChipDisabled: {
    opacity: 0.4,
  },
  slotChipText: { color: '#0f172a', fontWeight: '600' },
  slotChipTextSelected: { color: '#fff' },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 8,
    marginBottom: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
  },
});
