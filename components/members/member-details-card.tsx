import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { Surface } from "@/components/ui/surface";
import { Heading } from "../ui/heading";
import MemberTotalAssets from "@/components/members/member-total-assets";
import { StyleSheet, View } from "react-native";
import { THEME_COLORS, Colors } from "@/constants/theme";
import { HStack } from "../ui/hstack";
import { Badge, BadgeIcon, BadgeText } from '@/components/ui/badge';
import { CheckIcon } from "@/components/ui/icon"

export default function MemberDetailsCard({ member }: { member: any }) {
    return (
        <Surface className="p-6" themed>
            <VStack space="lg">
                <HStack className="justtify-start items-center gap-3">
                    <Heading style={styles.nameStyle} size="3xl">{member?.userName}</Heading>
                    <View>
                        <Badge size="md" variant="solid" action="success" className="rounded border">
                          <BadgeText>ACTIVE</BadgeText>
                          <BadgeIcon as={CheckIcon} />
                        </Badge>
                    </View>
                </HStack>
                <MemberTotalAssets userName={member?.userName || ""} amount={"0"} />
            </VStack>
        </Surface>
    )
}

const styles = StyleSheet.create({
    boxColorStyle: {
        backgroundColor: THEME_COLORS["50"]
    },
    nameStyle: {
        color: THEME_COLORS["500"]
    }
})