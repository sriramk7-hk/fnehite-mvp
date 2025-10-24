import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { Surface } from "@/components/ui/surface";
import { Heading } from "../ui/heading";

export default function MemberDetailsCard({ member }: { member: any }){
    return (
        <Surface className="p-6">
            <VStack space="xl" className="items-center">
            {
                member?.imageUrl && (
                <Image source={{ uri: member.imageUrl }} className="w-32 h-32 rounded-full" alt={member.userName} />
                )
            }
            <VStack space="xs" className="items-center">
                <Heading size="3xl">{member?.userName}</Heading>
                <Text className="text-gray-500 dark:text-gray-400">
                {member?.email}
                </Text>
            </VStack>
            </VStack>
        </Surface>
    )
}