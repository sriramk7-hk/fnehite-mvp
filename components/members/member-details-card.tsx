import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { Surface } from "@/components/ui/surface";
import { Heading } from "../ui/heading";
import TotalAssets from "@/components/members/member-total-assets";

export default function MemberDetailsCard({ member }: { member: any }) {
    return (
        <Surface className="p-6">

            <VStack space="xl" className="items-center">
                <TotalAssets amount={"$ 20,000"} />
                <VStack space="xs" className="items-center">
                    <Heading size="3xl">{member?.userName}</Heading>
                    <Text>
                        {member?.email}
                    </Text>
                </VStack>
            </VStack>
        </Surface>
    )
}