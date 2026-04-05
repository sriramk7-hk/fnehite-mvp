import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Platform, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Surface } from '@/components/ui/surface';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { requestUploadUrl, confirmUpload, memoryKeys } from '@/api/memories';
import { fetchGoals, goalKeys } from '@/api/goals';
import { uploadToR2 } from '@/utils/upload';
import { useMembersStore } from '@/stores/membersStore';
import { useMessage } from '@/context/MessageContext';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MediaPicker } from '@/components/ui/media-picker';
import { Textarea, TextareaInput } from '@/components/ui/textarea';

interface AddMemoryFormProps {
    initialGoalId?: string;
}

export function AddMemoryForm({ initialGoalId }: AddMemoryFormProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [memoryDate, setMemoryDate] = useState<Date>(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedGoalId, setSelectedGoalId] = useState<string | null>(initialGoalId || null);
    const [selectedAsset, setSelectedAsset] = useState<ImagePicker.ImagePickerAsset | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);

    const currentMember = useMembersStore(s => s.currentMember);
    const { showMessage } = useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();

    const { data: goalsResp } = useQuery({
        queryKey: goalKeys.investorGoals(currentMember?.id || ''),
        queryFn: () => fetchGoals(currentMember?.id || ''),
        enabled: !!currentMember?.id,
    });

    const goals = goalsResp?.goals || [];

    const saveMutation = useMutation({
        mutationFn: async () => {
            if (!selectedAsset) throw new Error('Please select a photo');
            if (!title.trim()) throw new Error('Please enter a title');
            if (!currentMember?.id) throw new Error('No investor selected');

            const fileName = selectedAsset.fileName || `memory_${Date.now()}.jpg`;
            const fileType = selectedAsset.mimeType || 'image/jpeg';

            // 1. Request presigned URL
            const { data: uploadData } = await requestUploadUrl({
                investorId: currentMember.id,
                fileType,
                fileName,
            });

            // 2. Upload to R2
            const response = await fetch(selectedAsset.uri);
            const blob = await response.blob();
            await uploadToR2(uploadData.presignedUrl, blob, fileType, (percent) => {
                setUploadProgress(percent);
            });

            // 3. Confirm
            const confirmResult = await confirmUpload({
                mediaId: uploadData.mediaId,
                investorId: currentMember.id,
                title: title.trim(),
                description: description.trim() || undefined,
                goalId: selectedGoalId || undefined,
                memoryDate,
            });

            return confirmResult;
        },
        onSuccess: () => {
            showMessage({ type: 'success', message: 'Memory saved successfully!' });
            queryClient.invalidateQueries({ queryKey: memoryKeys.timeline(currentMember?.id || '') });
            router.canGoBack() && router.back();
        },
        onError: (err: any) => {
            showMessage({ type: 'error', message: err.message || 'Failed to save memory' });
        },
    });

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <Surface style={styles.card}>
                <VStack space="lg">
                    {/* Header */}
                    <VStack space="xs">
                        <Text style={styles.sectionLabel}>CREATION VAULT</Text>
                        <Text style={styles.title}>Capture the{'\n'}Milestone</Text>
                        <Text style={styles.subtitle}>
                            Document the moments your wealth has enabled. Every memory is a brick in your legacy.
                        </Text>
                    </VStack>

                    {/* Media Picker */}
                    <MediaPicker
                        selectedAsset={selectedAsset}
                        onSelect={setSelectedAsset}
                        allowsEditing={true}
                        quality={0.8}
                    />

                    {/* Title */}

                    <VStack space="sm">
                        <Text style={styles.inputLabel}>Title</Text>
                        <Input style={styles.input}>
                            <InputField
                                placeholder="e.g., First Day of School"
                                value={title}
                                onChangeText={setTitle}
                            />
                        </Input>
                    </VStack>


                    <VStack space="sm">
                        <Text style={styles.inputLabel}>The Story</Text>
                        <Textarea style={styles.textArea} size="md">
                            <TextareaInput value={description}
                                onChangeText={setDescription} placeholder="What happened? Describe the feeling of this achievement..." />
                        </Textarea>
                    </VStack>



                    {/* Date */}
                    <VStack space="sm">
                        <Text style={styles.inputLabel}>Date</Text>
                        <Pressable onPress={() => setShowDatePicker(true)} style={styles.inputBox}>
                            <Text style={styles.inputText}>
                                {memoryDate.toLocaleDateString()}
                            </Text>
                            <MaterialCommunityIcons name="calendar-blank" size={20} color="#64748b" />
                        </Pressable>
                        {showDatePicker && (
                            <DateTimePicker
                                value={memoryDate}
                                mode="date"
                                display="default"
                                onChange={(event, selectedDate) => {
                                    setShowDatePicker(Platform.OS === 'ios');
                                    if (selectedDate) setMemoryDate(selectedDate);
                                }}
                            />
                        )}
                    </VStack>

                    {/* Link to Goal */}
                    <VStack space="sm">
                        <Text style={styles.inputLabel}>Link to Goal</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            <HStack space="sm">
                                <Pressable
                                    style={[styles.goalChip, !selectedGoalId && styles.goalChipActive]}
                                    onPress={() => setSelectedGoalId(null)}
                                >
                                    <Text style={[styles.goalChipText, !selectedGoalId && styles.goalChipTextActive]}>
                                        None
                                    </Text>
                                </Pressable>
                                {goals.map((goal: any) => {
                                    const isActive = selectedGoalId === goal.goalId;
                                    return (
                                        <Pressable
                                            key={goal.goalId}
                                            style={[styles.goalChip, isActive && styles.goalChipActive]}
                                            onPress={() => setSelectedGoalId(goal.goalId)}
                                        >
                                            <Text style={[styles.goalChipText, isActive && styles.goalChipTextActive]}>
                                                {goal.goalName}
                                            </Text>
                                        </Pressable>
                                    );
                                })}
                            </HStack>
                        </ScrollView>
                    </VStack>

                    {/* Progress */}
                    {saveMutation.isPending && (
                        <HStack space="sm" style={styles.progressBar}>
                            <ActivityIndicator size="small" color="#1d4ed8" />
                            <Text style={styles.progressText}>Uploading... {uploadProgress}%</Text>
                        </HStack>
                    )}

                    {/* Actions */}
                    <VStack space="md" className="mt-2">
                        <Button
                            size="lg"
                            onPress={() => saveMutation.mutate()}
                            isDisabled={saveMutation.isPending || !selectedAsset || !title.trim()}
                        >
                            <ButtonText>Save Memory</ButtonText>
                        </Button>
                        <Pressable style={styles.cancelBtn} onPress={() => router.canGoBack() && router.back()}>
                            <Text style={styles.cancelBtnText}>Cancel</Text>
                        </Pressable>
                    </VStack>
                </VStack>
            </Surface>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 20,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#3b82f6',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#0f172a',
        lineHeight: 32,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        lineHeight: 20,
        marginTop: 4,
    },

    inputLabel: {
        fontSize: 14,
        color: '#334155',
        fontWeight: '600',
    },
    input: {
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 10,
        height: 50,
        fontSize: 15,
        backgroundColor: '#f8fafc',
    },
    textArea: {
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 10,
        fontSize: 15,
        backgroundColor: '#f8fafc',
    },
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
    goalChip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        backgroundColor: '#f8fafc',
    },
    goalChipActive: {
        borderColor: '#3b82f6',
        backgroundColor: '#eff6ff',
    },
    goalChipText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748b',
    },
    goalChipTextActive: {
        color: '#1d4ed8',
    },
    progressBar: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    progressText: {
        fontSize: 14,
        color: '#1d4ed8',
        fontWeight: '600',
    },
    cancelBtn: {
        alignItems: 'center',
        paddingVertical: 10,
    },
    cancelBtnText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#64748b',
    },
});
