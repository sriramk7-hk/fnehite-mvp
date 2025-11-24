import React from "react";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { Surface } from "@/components/ui/surface";
import { Heading } from "../ui/heading";
import MemberTotalAssets from "@/components/members/member-total-assets";
import { StyleSheet } from "react-native";
import { THEME_COLORS, Colors } from "@/constants/theme";

export default function MemberDetailsCard({ member }: { member: any }) {
    return (
        <Surface className="p-6" style={styles.boxColorStyle}>
            <VStack space="lg" className="items-center">
                <MemberTotalAssets userName={member?.userName || ""} amount={"$ 20,000"} />
                <Heading style={styles.nameStyle} size="3xl">{member?.userName}</Heading>
            </VStack>
        </Surface>
    )
}

const styles = StyleSheet.create({
    boxColorStyle: {
        backgroundColor: THEME_COLORS["50"],
        borderColor: THEME_COLORS["500"],
        borderWidth: 1
    },
    nameStyle: {
        color: THEME_COLORS["500"]
    }
})