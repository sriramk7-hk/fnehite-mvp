import React, { useState } from "react"
import { View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ThemedInput } from "@/components/themed-input";
import DateScrollPicker from "@/components/date-scroll-picker";
import GenderToggle from "@/components/gender-toggle";
import ProgressNavigation from "@/components/progress-navigation";

export const RegistrationHome = (props: any) => {
    const [page, setPage] = useState(1);
    const totalPages = 4;

    const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));
    const handleBack = () => setPage((p) => Math.max(1, p - 1));

    return (
        <View>
            <VStack>
                {/* Personal Details */}
                {page === 1 && <VStack>
                    <ThemedText type="title" themed>Welcome 😄</ThemedText>
                    <ThemedText className="mt-2" type="subtitleThin" themed>Thanks for choosing us. Let's get started! Help us know more about you.</ThemedText>


                    <VStack className="mt-6">
                            <VStack space="md">
                                <HStack space="sm">
                                    <ThemedInput className="w-1/2" placeholder="First Name" size="xl" themed />
                                    <ThemedInput className="w-1/2" placeholder="Last Name" size="xl" themed />    
                                </HStack>
                                <ThemedInput placeholder="Email" size="xl" themed keyboardType="email-address" />

                                <VStack className="mt-4" space="lg">
                                    <ThemedText type="subtitleThin" themed>PAN</ThemedText>
                                    <ThemedInput placeholder="PAN" size="xl" themed />
                                </VStack>

                                <VStack className="mt-4" space="lg">
                                    <ThemedText type="subtitleThin" themed>Last Four Digit Of Aadhaar</ThemedText>
                                    <ThemedInput placeholder="Aadhaar" size="xl" themed />
                                </VStack>
                                <VStack className="mt-4" space="lg">
                                    <ThemedText type="subtitleThin" themed>Birthday 🎂</ThemedText>
                                    <DateScrollPicker minYear={1950} visibleItemCount={2} maxYear={new Date().getFullYear()} />
                                </VStack>

                                <VStack className="mt-4" space="lg">
                                    <ThemedText type="subtitleThin" themed>Gender</ThemedText>
                                    <GenderToggle size="md" />
                                </VStack>
                        
                            </VStack>
                    
                    </VStack>
                </VStack>}




                    {/* Identification */}
                    {page === 2 && <VStack>
                        <ThemedText className="mt-2" type="subtitleThin" themed>Help us understand about your family finances.</ThemedText>
                        <VStack space="md">
                            
                        </VStack>
                    </VStack>}  

                    {/* Identification */}


                    {/* Financial Details */}

                    {/* Financial Details */}


                    


                {/* Bottom navigation */}
                <ProgressNavigation step={page} total={totalPages} onNext={handleNext} onBack={handleBack} />
            </VStack>
        </View>
    )
}