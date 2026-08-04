import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { Surface } from "@/components/ui/surface";
import { Heading } from "../ui/heading";
import { StyleSheet, View, ActivityIndicator, Pressable } from "react-native";
import { THEME_COLORS } from "@/constants/theme";
import { HStack } from "../ui/hstack";
import { Badge, BadgeIcon, BadgeText } from '@/components/ui/badge';
import { CheckIcon, EditIcon } from "@/components/ui/icon";
import { Button, ButtonText, ButtonIcon } from "../ui/button";
import { Input, InputField } from "../ui/input";
import { useMembersStore } from "@/stores/membersStore";
import { editMember, memberKeys, requestPhotoUpload, confirmPhotoUpload } from "@/api/member";
import { investorKeys } from "@/api/investors";
import { useMessage } from "@/context/MessageContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MediaPicker } from "@/components/ui/media-picker";
import * as ImagePicker from "expo-image-picker";
import { uploadImageAsset, getR2PublicUrl } from "@/utils/upload";
import { Image } from "expo-image";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useCartStore } from "@/stores/cart-store";
import { CART_COPY } from "@/constants/cart";

export default function MemberDetailsCard({ member }: { member: any }) {
    const [isEditing, setIsEditing] = React.useState(false);
    const [selectedAsset, setSelectedAsset] = React.useState<ImagePicker.ImagePickerAsset | null>(null);
    const [uploadProgress, setUploadProgress] = React.useState(0);

    const { firstName: initFirst = "", lastName: initLast = "" } = React.useMemo(() => {
        const parts = (member?.name || member?.userName || "").split(" ");
        return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
    }, [member?.name, member?.userName]);

    const [firstName, setFirstName] = React.useState(initFirst);
    const [lastName, setLastName] = React.useState(initLast);

    React.useEffect(() => {
        setFirstName(initFirst);
        setLastName(initLast);
    }, [initFirst, initLast]);

    const { showMessage } = useMessage();
    const updateCurrentMember = useMembersStore(s => s.updateCurrentMember);
    const updateMemberInList = useMembersStore(s => s.updateMemberInList);
    const queryClient = useQueryClient();

    const memberId = member?.id || member?._id;
    const cartCount = useCartStore((s) => (s.investorId === memberId ? s.items.length : 0));

    // --- Name-only update ---
    const nameMutation = useMutation({
        mutationFn: (data: any) => editMember(memberId, data),
        onSuccess: () => {
            showMessage({ message: "Profile updated successfully", type: "success" });
            setIsEditing(false);
            setSelectedAsset(null);
            updateCurrentMember({ name: `${firstName} ${lastName}` });
            queryClient.invalidateQueries({ queryKey: memberKeys.all });
        },
        onError: (error: any) => {
            showMessage({ message: error.message || "Failed to update profile", type: "error" });
        }
    });

    // --- Photo upload (presign → R2 PUT → confirm) ---
    const photoMutation = useMutation({
        mutationFn: async () => {
            if (!selectedAsset) return null;
            const fileName = selectedAsset.fileName || `profile_${Date.now()}.jpg`;
            const fileType = selectedAsset.mimeType || "image/jpeg";

            // 1. Request presigned URL
            const { data: uploadData } = await requestPhotoUpload({ memberId, fileType, fileName });

            // 2. Upload blob to R2 (RN-safe: reads local file via XHR blob to avoid 0-byte fetch.blob() on Android)
            await uploadImageAsset(selectedAsset.uri, uploadData.presignedUrl, fileType, (pct) => setUploadProgress(pct));

            // 3. Confirm & persist mediaId + storageKey
            await confirmPhotoUpload({ memberId, mediaId: uploadData.mediaId, storageKey: uploadData.storageKey });

            return uploadData.storageKey;
        },
        onSuccess: (storageKey) => {
            if (storageKey) {
                if (memberId) {
                    updateMemberInList(memberId, { profileImage: storageKey });
                } else {
                    updateCurrentMember({ profileImage: storageKey });
                }
            }
            showMessage({ message: "Photo updated successfully", type: "success" });
            setSelectedAsset(null);
            setUploadProgress(0);
            queryClient.invalidateQueries({ queryKey: memberKeys.all });
            queryClient.invalidateQueries({ queryKey: investorKeys.all });
        },
        onError: (error: any) => {
            showMessage({ message: error.message || "Failed to upload photo", type: "error" });
        }
    });

    const handleSave = async () => {
        if (!firstName.trim() || !lastName.trim()) {
            showMessage({ message: "First and last name are required", type: "error" });
            return;
        }
        // Run name update and photo upload in parallel when both changed
        const ops: Promise<any>[] = [nameMutation.mutateAsync({ firstName: firstName.trim(), lastName: lastName.trim() })];
        if (selectedAsset) ops.push(photoMutation.mutateAsync());
        try {
            await Promise.all(ops);
        } catch {
            // errors handled inside mutations
        }
    };

    const handleCancel = () => {
        setFirstName(initFirst);
        setLastName(initLast);
        setSelectedAsset(null);
        setUploadProgress(0);
        setIsEditing(false);
    };

    const isSaving = nameMutation.isPending || photoMutation.isPending;

    // Resolve avatar source: if member has a profileImage (R2 key), show it; else show initials later
    const profileImageUrl = member?.profileImage ? getR2PublicUrl(member.profileImage) : null;

    return (
        <Surface className="p-6">
            <VStack space="lg">
                {/* ── View Mode ─────────────────────────────────── */}
                {!isEditing ? (
                    <HStack className="justify-between items-center">
                        <HStack space="md" className="items-center flex-1">
                            {/* Avatar */}
                            {profileImageUrl ? (
                                <Image
                                    source={{ uri: profileImageUrl }}
                                    style={styles.avatar}
                                    contentFit="cover"
                                />
                            ) : (
                                <View style={styles.initialsAvatar}>
                                    <Text style={styles.initialsText}>
                                        {`${initFirst.charAt(0)}${initLast.charAt(0)}`.toUpperCase()}
                                    </Text>
                                </View>
                            )}

                            <VStack className="flex-1">
                                <VStack space="xs">
                                    <Heading style={styles.nameStyle} size="xl">
                                        {member?.name || member?.userName}
                                    </Heading>
                                    {cartCount > 0 && (
                                        <HStack space="xs" style={styles.cartChip}>
                                            <MaterialCommunityIcons name="cart" size={12} color="#4338ca" />
                                            <Text style={styles.cartChipText}>{cartCount} {CART_COPY.MEMBER_CART_CHIP}</Text>
                                        </HStack>
                                    )}
                                </VStack>

                            </VStack>
                        </HStack>

                        <Button variant="outline" action="primary" size="sm" onPress={() => setIsEditing(true)}>
                            <ButtonIcon as={EditIcon} />
                            <ButtonText>Edit</ButtonText>
                        </Button>
                    </HStack>
                ) : (
                    /* ── Edit Mode ─────────────────────────────────── */
                    <VStack space="lg">
                        {/* Profile photo at top */}
                        <VStack space="sm" className="items-center">
                            {/* Preview: show selected local asset, existing R2 photo, or initials placeholder */}
                            {selectedAsset ? (
                                <Image
                                    source={{ uri: selectedAsset.uri }}
                                    style={styles.avatarLarge}
                                    contentFit="cover"
                                />
                            ) : profileImageUrl ? (
                                <Image
                                    source={{ uri: profileImageUrl }}
                                    style={styles.avatarLarge}
                                    contentFit="cover"
                                />
                            ) : (
                                <View style={styles.initialsAvatarLarge}>
                                    <Text style={styles.initialsTextLarge}>
                                        {`${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()}
                                    </Text>
                                </View>
                            )}

                            {/* Upload progress */}
                            {photoMutation.isPending && (
                                <HStack space="sm" className="items-center">
                                    <ActivityIndicator size="small" color={THEME_COLORS[500]} />
                                    <Text size="sm" className="text-blue-600">Uploading photo… {uploadProgress}%</Text>
                                </HStack>
                            )}
                        </VStack>

                        {/* Media picker (compact) */}
                        <MediaPicker
                            selectedAsset={selectedAsset}
                            onSelect={setSelectedAsset}
                            mediaTypes="images"
                            allowsEditing
                            quality={0.85}
                            title="Change Profile Photo"
                            subtitle="Tap to choose from gallery or camera"
                        />

                        {/* Name fields */}
                        <VStack space="sm">
                            <Text size="sm" className="text-gray-500 font-semibold">First Name</Text>
                            <Input variant="outline" size="md">
                                <InputField
                                    placeholder="First Name"
                                    value={firstName}
                                    onChangeText={setFirstName}
                                />
                            </Input>
                        </VStack>

                        <VStack space="sm">
                            <Text size="sm" className="text-gray-500 font-semibold">Last Name</Text>
                            <Input variant="outline" size="md">
                                <InputField
                                    placeholder="Last Name"
                                    value={lastName}
                                    onChangeText={setLastName}
                                />
                            </Input>
                        </VStack>

                        {/* Cancel / Save row */}
                        <HStack space="sm" className="justify-end pt-2">
                            <Button variant="outline" action="secondary" size="sm" onPress={handleCancel} isDisabled={isSaving}>
                                <ButtonText>Cancel</ButtonText>
                            </Button>
                            <Button variant="solid" action="primary" size="sm" onPress={handleSave} isDisabled={isSaving}>
                                <ButtonText>{isSaving ? "Saving…" : "Save"}</ButtonText>
                            </Button>
                        </HStack>
                    </VStack>
                )}
            </VStack>
        </Surface>
    );
}

const AVATAR_SIZE = 64;
const AVATAR_SIZE_LARGE = 96;

const styles = StyleSheet.create({
    avatar: {
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: AVATAR_SIZE / 2,
    },
    initialsAvatar: {
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: AVATAR_SIZE / 2,
        backgroundColor: THEME_COLORS[500],
        alignItems: "center",
        justifyContent: "center",
    },
    initialsText: {
        color: "#fff",
        fontSize: AVATAR_SIZE * 0.38,
        fontWeight: "700",
    },
    avatarLarge: {
        width: AVATAR_SIZE_LARGE,
        height: AVATAR_SIZE_LARGE,
        borderRadius: AVATAR_SIZE_LARGE / 2,
        alignSelf: "center",
    },
    initialsAvatarLarge: {
        width: AVATAR_SIZE_LARGE,
        height: AVATAR_SIZE_LARGE,
        borderRadius: AVATAR_SIZE_LARGE / 2,
        backgroundColor: THEME_COLORS[500],
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
    },
    initialsTextLarge: {
        color: "#fff",
        fontSize: AVATAR_SIZE_LARGE * 0.38,
        fontWeight: "700",
    },
    nameStyle: {
        color: THEME_COLORS["500"],
    },
    cartChip: {
        alignSelf: 'flex-start',
        marginTop: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 999,
        backgroundColor: '#e0e7ff',
        alignItems: 'center',
    },
    cartChipText: {
        color: '#4338ca',
        fontSize: 10,
        fontWeight: '700',
    },
});