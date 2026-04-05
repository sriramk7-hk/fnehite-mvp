import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Image as ImageIcon, Video, X } from 'lucide-react-native';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';

type MediaType = 'images' | 'videos' | 'livePhotos';

interface MediaPickerProps {
    onSelect: (asset: ImagePicker.ImagePickerAsset | null) => void;
    selectedAsset?: ImagePicker.ImagePickerAsset | null;
    mediaTypes?: MediaType;
    allowsEditing?: boolean;
    quality?: number;
    title?: string;
    subtitle?: string;
    containerStyle?: any;
}

export function MediaPicker({
    onSelect,
    selectedAsset,
    mediaTypes = 'images',
    allowsEditing = true,
    quality = 0.8,
    title = "Upload Media",
    subtitle = "Images or Videos",
    containerStyle
}: MediaPickerProps) {

    const requestPermissions = async () => {
        const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
        const libraryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
        return cameraStatus.status === 'granted' && libraryStatus.status === 'granted';
    };

    const handleLibrary = async () => {
        try {

            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Alert.alert("Permission Required", "Camera and gallery permissions are needed.");
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes,
                allowsEditing,
                quality,
            });

            console.log("RESULT", result)

            if (!result.canceled && result.assets?.length > 0) {
                onSelect(result.assets[0]);
            }
        } catch (err: any) {
            console.log(err)
        }
    };

    const handleCamera = async () => {
        try {

            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Alert.alert("Permission Required", "Camera and gallery permissions are needed.");
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                mediaTypes,
                allowsEditing,
                quality,
            });

            console.log("RESULT", result)

            if (!result.canceled && result.assets?.length > 0) {
                onSelect(result.assets[0]);
            }
        } catch (err: any) {
            console.log(err)
        }
    };

    const promptOptions = () => {
        Alert.alert(
            "Select Media",
            "Choose an option to add media",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Take Photo/Video", onPress: handleCamera },
                { text: "Choose from Library", onPress: handleLibrary },
            ]
        );
    };

    const handleClear = () => {
        onSelect(null);
    };

    const isVideo = selectedAsset?.type === 'video' || selectedAsset?.mimeType?.startsWith('video/');

    return (
        <View style={[styles.container, containerStyle]}>
            {selectedAsset ? (
                <View style={styles.selectedContainer}>
                    {isVideo ? (
                        <View style={styles.videoPlaceholder}>
                            <Video size={48} color="#94a3b8" />
                            <Text style={styles.videoText}>Video Selected</Text>
                        </View>
                    ) : (
                        <Image
                            source={{ uri: selectedAsset.uri }}
                            style={styles.selectedImage}
                            contentFit="cover"
                        />
                    )}
                    <Pressable style={styles.clearBtn} onPress={handleClear}>
                        <X size={16} color="#fff" />
                    </Pressable>
                </View>
            ) : (
                <Pressable style={styles.pickerArea} onPress={promptOptions}>
                    <VStack style={styles.placeholderContent} space="sm">
                        <HStack space="md" style={styles.iconRow}>
                            <View style={styles.iconWrap}>
                                <Camera size={24} color="#1d4ed8" />
                            </View>
                            <View style={styles.iconWrap}>
                                <ImageIcon size={24} color="#1d4ed8" />
                            </View>
                        </HStack>
                        <Text style={styles.title}>{title}</Text>
                        <Text style={styles.subtitle}>{subtitle}</Text>
                    </VStack>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    pickerArea: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        borderStyle: 'dashed',
        backgroundColor: '#f8fafc',
    },
    placeholderContent: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 36,
    },
    iconRow: {
        marginBottom: 8,
    },
    iconWrap: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#dbeafe',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 12,
        color: '#94a3b8',
    },
    selectedContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#f1f5f9',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        position: 'relative',
    },
    selectedImage: {
        width: '100%',
        height: 200,
    },
    videoPlaceholder: {
        width: '100%',
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    videoText: {
        marginTop: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#64748b',
    },
    clearBtn: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    }
});
