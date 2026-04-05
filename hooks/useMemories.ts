import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import { memoryKeys, requestUploadUrl, confirmUpload, fetchTimeline, fetchGoalTimeline } from '@/api/memories';
import { uploadToR2 } from '@/utils/upload';
import { useState } from 'react';

export const useTimeline = (investorId: string) => {
  return useQuery({
    queryKey: memoryKeys.timeline(investorId),
    queryFn: () => fetchTimeline(investorId),
    enabled: !!investorId,
  });
};

export const useGoalTimeline = (goalId: string) => {
  return useQuery({
    queryKey: memoryKeys.goalTimeline(goalId),
    queryFn: () => fetchGoalTimeline(goalId),
    enabled: !!goalId,
  });
};

export const useUploadMemory = () => {
  const queryClient = useQueryClient();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const mutation = useMutation({
    mutationFn: async ({
      investorId,
      title,
      description,
      goalId,
      memoryDate,
    }: {
      investorId: string;
      title: string;
      description?: string;
      goalId?: string;
      memoryDate?: Date;
    }) => {
      setIsUploading(true);
      setUploadProgress(0);

      try {
        // 1. Pick Image
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsEditing: true,
          quality: 0.8,
        });

        if (result.canceled || !result.assets || result.assets.length === 0) {
          throw new Error('Image selection cancelled');
        }

        const asset = result.assets[0];
        const fileName = asset.fileName || `upload_${Date.now()}.jpg`;
        const fileType = asset.mimeType || 'image/jpeg';

        // 2. Request Presigned URL
        const { data: uploadData } = await requestUploadUrl({
          investorId,
          fileType,
          fileName,
        });

        const { presignedUrl, mediaId } = uploadData;

        // 3. Upload to R2
        // For React Native, we need to fetch the local URI to get a blob
        const response = await fetch(asset.uri);
        const blob = await response.blob();

        await uploadToR2(presignedUrl, blob, fileType, (percent) => {
          setUploadProgress(percent);
        });

        // 4. Confirm Upload
        const confirmResult = await confirmUpload({
          mediaId,
          investorId,
          title,
          description,
          goalId,
          memoryDate,
        });

        return confirmResult;
      } catch (error) {
          console.error("Upload process error:", error);
          throw error;
      } finally {
        setIsUploading(false);
      }
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: memoryKeys.timeline(variables.investorId) });
    },
  });

  return {
    ...mutation,
    uploadProgress,
    isUploading,
  };
};
