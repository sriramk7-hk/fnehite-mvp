import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import {
  memoryKeys,
  requestUploadUrl,
  confirmUpload,
  fetchTimeline,
  fetchFamilyTimeline,
  fetchGoalTimeline,
  fetchFamilyMemoriesOverview,
} from '@/api/memories';
import { uploadToR2 } from '@/utils/upload';
import { useState } from 'react';
import type { MemoryInvestmentType } from '@/enums/memory';

export const useTimeline = (investorId: string) => {
  return useQuery({
    queryKey: memoryKeys.timeline(investorId),
    queryFn: () => fetchTimeline(investorId),
    enabled: !!investorId,
  });
};

export const useFamilyTimeline = () => {
  return useQuery({
    queryKey: memoryKeys.familyTimeline(),
    queryFn: () => fetchFamilyTimeline(),
  });
};

export const useFamilyMemoriesOverview = () => {
  return useQuery({
    queryKey: memoryKeys.familyOverview(),
    queryFn: () => fetchFamilyMemoriesOverview(),
  });
};

export const useGoalTimeline = (goalId: string) => {
  return useQuery({
    queryKey: memoryKeys.goalTimeline(goalId),
    queryFn: () => fetchGoalTimeline(goalId),
    enabled: !!goalId,
  });
};

export type AddMemoryParams = {
  investorId: string;
  title: string;
  description?: string;
  goalId?: string;
  orderId?: string;
  investmentType?: MemoryInvestmentType;
  memoryDate?: Date;
  // If provided, skip the image-picker step and upload this asset directly.
  asset?: { uri: string; fileName?: string; mimeType?: string };
  // Pass false to create a text-only memory (no media upload/attachment).
  withImage?: boolean;
};

// Single entry point for creating a memory anywhere in the app.
// Handles: (optional) pick image → request upload URL → upload to R2 → confirm →
// invalidate every query that could be showing this memory.
export const useAddMemory = () => {
  const queryClient = useQueryClient();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const mutation = useMutation({
    mutationFn: async (params: AddMemoryParams) => {
      const {
        investorId,
        title,
        description,
        goalId,
        orderId,
        investmentType,
        memoryDate,
        asset: providedAsset,
        withImage = true,
      } = params;

      setIsUploading(true);
      setUploadProgress(0);

      try {
        let mediaId: string | undefined;

        if (withImage) {
          let asset = providedAsset;
          if (!asset) {
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              quality: 0.8,
            });

            if (result.canceled || !result.assets || result.assets.length === 0) {
              throw new Error('Image selection cancelled');
            }
            const picked = result.assets[0];
            asset = {
              uri: picked.uri,
              fileName: picked.fileName || undefined,
              mimeType: picked.mimeType || undefined,
            };
          }

          const fileName = asset.fileName || `upload_${Date.now()}.jpg`;
          const fileType = asset.mimeType || 'image/jpeg';

          const { data: uploadData } = await requestUploadUrl({
            investorId,
            fileType,
            fileName,
          });

          mediaId = uploadData.mediaId;

          const response = await fetch(asset.uri);
          const blob = await response.blob();

          await uploadToR2(uploadData.presignedUrl, blob, fileType, (percent) => {
            setUploadProgress(percent);
          });
        }

        const confirmResult = await confirmUpload({
          mediaId: mediaId as string,
          investorId,
          title,
          description,
          goalId,
          orderId,
          investmentType,
          memoryDate,
        });

        return confirmResult;
      } catch (error) {
        console.error('Add memory error:', error);
        throw error;
      } finally {
        setIsUploading(false);
      }
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: memoryKeys.timeline(variables.investorId) });
      queryClient.invalidateQueries({ queryKey: memoryKeys.familyTimeline() });
      queryClient.invalidateQueries({ queryKey: memoryKeys.familyOverview() });
      queryClient.invalidateQueries({ queryKey: memoryKeys.investorsSummary() });
      if (variables.goalId) {
        queryClient.invalidateQueries({ queryKey: memoryKeys.goalTimeline(variables.goalId) });
      }
      if (variables.orderId) {
        queryClient.invalidateQueries({ queryKey: memoryKeys.orderTimeline(variables.orderId) });
      }
    },
  });

  return {
    addMemory: mutation.mutateAsync,
    ...mutation,
    uploadProgress,
    isUploading,
  };
};

// Back-compat shim: existing callers of useUploadMemory keep working while we
// migrate call sites over to useAddMemory.
export const useUploadMemory = useAddMemory;
