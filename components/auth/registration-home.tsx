import React, { useState } from "react"
import { View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ThemedInput } from "@/components/themed-input";
import DateScrollPicker from "@/components/date-scroll-picker";
import GenderToggle from "@/components/gender-toggle";
import ProgressNavigation from "@/components/progress-navigation";
import SelectWithLink from "../select-with-link";
import * as SELECTION from "@/constants/select";
import RadioList from "@/components/radio-list";
import { INVESTING_EXPERIENCE_OPTIONS, RISK_TOLERANCE_OPTIONS, INVESTING_TIME_LINE_OPTIONS } from "@/data/registration";

export const RegistrationHome = (props: any) => {
    const [page, setPage] = useState(1);
    const totalPages = 6;

    const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));
    const handleBack = () => setPage((p) => Math.max(1, p - 1));

    return (
        <View>
            <VStack>
                {/* Personal Details */}
                {page === 1 && <VStack>
                    <ThemedText type="title" themed>Welcome 😄</ThemedText>
                    <ThemedText className="mt-2" type="subtitleThin" themed>Thanks for choosing us. Let's get started! Help us know more about you.</ThemedText>


                    <VStack className="mt-8">
                        <VStack space="4xl">
                            <VStack space="xl">
                                <HStack space="sm">
                                    <ThemedInput className="w-1/2" placeholder="First Name" size="xl" themed />
                                    <ThemedInput className="w-1/2" placeholder="Last Name" size="xl" themed />    
                                </HStack>
                                <ThemedInput placeholder="Email" size="xl" themed keyboardType="email-address" />
                                <ThemedInput placeholder="Mobile Number" size="xl" themed keyboardType="number-pad" />
                            </VStack>
                            <VStack space="lg">
                                <ThemedText type="subtitleThin" themed>Birthday 🎂</ThemedText>
                                <DateScrollPicker minYear={1950} visibleItemCount={2} maxYear={new Date().getFullYear()} />
                            </VStack>

                            <VStack space="lg">
                                <ThemedText type="subtitleThin" themed>Gender</ThemedText>
                                <GenderToggle size="md" />
                            </VStack>
                    
                        </VStack>
                    
                    </VStack>
                </VStack>}




                {/* Financial Details */}
                {page === 2 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>Help us understand about your family finances.</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <SelectWithLink options={SELECTION.EMPLOYMENT_STATUS_OPTIONS} placeholder="Are you employed?" />
                        <SelectWithLink options={SELECTION.OCCUPATION_OPTIONS} placeholder="What is your occupation?" />
                        <SelectWithLink options={SELECTION.WEALTH_SOURCE_OPTIONS} placeholder="What is your wealth source?" />
                        <SelectWithLink options={SELECTION.INCOME_SLAB_OPTIONS} placeholder="What is your annual income?" />
                        <SelectWithLink options={SELECTION.POLITICALLY_EXPOSED_OPTIONS} placeholder="Are you politically exposed?" />
                    </VStack>
                </VStack>}  

                

                {page === 3 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>What is your investing experience?</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <RadioList list={INVESTING_EXPERIENCE_OPTIONS} />
                    </VStack>
                </VStack>}
                

                {page === 4 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>How long do you plan to invest these funds?</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <RadioList list={INVESTING_TIME_LINE_OPTIONS} />
                    </VStack>
                </VStack>}
                

                {page === 5 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>Which best describes your risk tolerance regarding investments?</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <RadioList list={RISK_TOLERANCE_OPTIONS} />
                    </VStack>
                </VStack>}
                
                
                {page === 6 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>Almost there! Please enter the required details to complete your registration.</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <VStack className="mt-4" space="lg">
                            <ThemedText type="subtitleThin" themed>PAN</ThemedText>
                            <ThemedInput placeholder="PAN" size="xl" themed />
                        </VStack>

                        <VStack className="mt-4" space="lg">
                            <ThemedText type="subtitleThin" themed>Last Four Digit Of Aadhaar</ThemedText>
                            <ThemedInput placeholder="Aadhaar" size="xl" themed />
                        </VStack>

                        <VStack className="mt-4" space="lg">
                            <ThemedText type="subtitleThin" themed>Please Enter a strong password</ThemedText>
                            <ThemedInput placeholder="Password" size="xl" themed secureTextEntry />
                        </VStack>


                    </VStack>
                </VStack>}
                    


                {/* Bottom navigation */}
                <ProgressNavigation className="mt-5" step={page} total={totalPages} onNext={handleNext} onBack={handleBack} />
            </VStack>
        </View>
    )
}