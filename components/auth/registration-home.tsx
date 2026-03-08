import React, { useState } from "react"
import { View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ThemedInput } from "@/components/themed-input";
import DateScrollPicker from "@/components/date-scroll-picker";
import GenderToggle, { Gender } from "@/components/gender-toggle";
import ProgressNavigation from "@/components/progress-navigation";
import SelectWithLink from "../select-with-link";
import * as SELECTION from "@/constants/select";
import RadioList from "@/components/radio-list";
import { INVESTING_EXPERIENCE_OPTIONS, RISK_TOLERANCE_OPTIONS, INVESTING_TIME_LINE_OPTIONS } from "@/data/registration";
import { Controller, useForm } from "react-hook-form";
import constants from "@/constants/constants";

type RegistrationFormValues = {
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    birthday: string;
    gender: Gender;
    employmentStatus: string;
    occupation: string;
    wealthSource: string;
    annualIncome: string;
    politicallyExposed: string;
    investingExperience: string;
    investingTimeline: string;
    riskTolerance: string;
    pan: string;
    aadhaarLastFour: string;
    password: string;
};

export const RegistrationHome = (props: { onSubmit: (data: RegistrationFormValues) => void }) => {

    const { onSubmit } = props
    const [page, setPage] = useState(1);
    const totalPages = 6;
    const { control, handleSubmit } = useForm<RegistrationFormValues>({
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            mobileNumber: "",
            birthday: "",
            gender: "" as Gender,
            employmentStatus: "",
            occupation: "",
            wealthSource: "",
            annualIncome: "",
            politicallyExposed: "",
            investingExperience: "",
            investingTimeline: "",
            riskTolerance: "",
            pan: "",
            aadhaarLastFour: "",
            password: "",
        },
    });

    const onSubmitForm = (data: RegistrationFormValues) => {
        onSubmit(data);
    };

    const isLastPage = page === totalPages;
    const handleNext = () => {
        if (page < totalPages) {
            setPage((p) => Math.min(totalPages, p + 1));
            return;
        } else if (isLastPage) {
            handleSubmit(onSubmitForm)();
        }
    };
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
                                    <Controller
                                        control={control}
                                        name="firstName"
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <ThemedInput className="w-1/2" placeholder="First Name" size="xl" themed onChangeText={onChange} onBlur={onBlur} value={value} />
                                        )}
                                    />
                                    <Controller
                                        control={control}
                                        name="lastName"
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <ThemedInput className="w-1/2" placeholder="Last Name" size="xl" themed onChangeText={onChange} onBlur={onBlur} value={value} />
                                        )}
                                    />
                                </HStack>
                                <Controller
                                    control={control}
                                    name="email"
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <ThemedInput placeholder="Email" size="xl" themed keyboardType="email-address" onChangeText={onChange} onBlur={onBlur} value={value} autoCapitalize="none" />
                                    )}
                                />
                                <Controller
                                    control={control}
                                    name="mobileNumber"
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <ThemedInput placeholder="Mobile Number" size="xl" themed keyboardType="number-pad" onChangeText={onChange} onBlur={onBlur} value={value} />
                                    )}
                                />
                            </VStack>
                            <VStack space="lg">
                                <ThemedText type="subtitleThin" themed>Birthday 🎂</ThemedText>
                                <Controller
                                    control={control}
                                    name="birthday"
                                    render={({ field: { onChange } }) => (
                                        <DateScrollPicker minYear={1950} visibleItemCount={2} maxYear={new Date().getFullYear()} onDateSelected={onChange} />
                                    )}
                                />
                            </VStack>

                            <VStack space="lg">
                                <ThemedText type="subtitleThin" themed>Gender</ThemedText>
                                <Controller
                                    control={control}
                                    name="gender"
                                    render={({ field: { onChange, value } }) => (
                                        <GenderToggle size="md" value={value} onChange={onChange} />
                                    )}
                                />
                            </VStack>
                    
                        </VStack>
                    
                    </VStack>
                </VStack>}




                {/* Financial Details */}
                {page === 2 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>Help us understand about your family finances.</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <Controller
                            control={control}
                            name="employmentStatus"
                            render={({ field: { onChange, value } }) => (
                                <SelectWithLink options={SELECTION.EMPLOYMENT_STATUS_OPTIONS} placeholder="Are you employed?" selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                        <Controller
                            control={control}
                            name="occupation"
                            render={({ field: { onChange, value } }) => (
                                <SelectWithLink options={SELECTION.OCCUPATION_OPTIONS} placeholder="What is your occupation?" selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                        <Controller
                            control={control}
                            name="wealthSource"
                            render={({ field: { onChange, value } }) => (
                                <SelectWithLink options={SELECTION.WEALTH_SOURCE_OPTIONS} placeholder="What is your wealth source?" selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                        <Controller
                            control={control}
                            name="annualIncome"
                            render={({ field: { onChange, value } }) => (
                                <SelectWithLink options={SELECTION.INCOME_SLAB_OPTIONS} placeholder="What is your annual income?" selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                        <Controller
                            control={control}
                            name="politicallyExposed"
                            render={({ field: { onChange, value } }) => (
                                <SelectWithLink options={SELECTION.POLITICALLY_EXPOSED_OPTIONS} placeholder="Are you politically exposed?" selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                    </VStack>
                </VStack>}  

                

                {page === 3 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>What is your investing experience?</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <Controller
                            control={control}
                            name="investingExperience"
                            render={({ field: { onChange, value } }) => (
                                <RadioList list={INVESTING_EXPERIENCE_OPTIONS} selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                    </VStack>
                </VStack>}
                

                {page === 4 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>How long do you plan to invest these funds?</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <Controller
                            control={control}
                            name="investingTimeline"
                            render={({ field: { onChange, value } }) => (
                                <RadioList list={INVESTING_TIME_LINE_OPTIONS} selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                    </VStack>
                </VStack>}
                

                {page === 5 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>Which best describes your risk tolerance regarding investments?</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <Controller
                            control={control}
                            name="riskTolerance"
                            render={({ field: { onChange, value } }) => (
                                <RadioList list={RISK_TOLERANCE_OPTIONS} selectedValue={value} onValueChange={onChange} />
                            )}
                        />
                    </VStack>
                </VStack>}
                
                
                {page === 6 && <VStack>
                    <ThemedText className="mt-4" type="title" themed>Almost there! Please enter the required details to complete your registration.</ThemedText>
                    <VStack space="lg" className="mt-6">
                        <VStack className="mt-4" space="lg">
                            <ThemedText type="subtitleThin" themed>PAN</ThemedText>
                            <Controller
                                control={control}
                                name="pan"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <ThemedInput placeholder="PAN" size="xl" themed onChangeText={onChange} onBlur={onBlur} value={value} autoCapitalize="characters" />
                                )}
                            />
                        </VStack>

                        <VStack className="mt-4" space="lg">
                            <ThemedText type="subtitleThin" themed>Last Four Digit Of Aadhaar</ThemedText>
                            <Controller
                                control={control}
                                name="aadhaarLastFour"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <ThemedInput placeholder="Aadhaar" size="xl" themed keyboardType="number-pad" onChangeText={onChange} onBlur={onBlur} value={value} maxLength={4} />
                                )}
                            />
                        </VStack>

                        <VStack className="mt-4" space="lg">
                            <ThemedText type="subtitleThin" themed>Please Enter a strong password</ThemedText>
                            <Controller
                                control={control}
                                name="password"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <ThemedInput placeholder="Password" size="xl" themed secureTextEntry onChangeText={onChange} onBlur={onBlur} value={value} />
                                )}
                            />
                        </VStack>


                    </VStack>
                </VStack>}
                    


                {/* Bottom navigation */}
                <ProgressNavigation className="mt-5" step={page} total={totalPages} onNext={handleNext} onBack={handleBack} nextLabel={isLastPage ? "Submit" : "Next"} allowNextOnLastStep />
            </VStack>
        </View>
    )
}