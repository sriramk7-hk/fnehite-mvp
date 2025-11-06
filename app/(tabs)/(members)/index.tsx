import { ScreenLayout } from "@/components/ui/screen-layout";
import { Surface } from "@/components/ui/surface";
import { DynamicForm } from "@/components/ui/form";
import { memberFormFields } from "@/data/members";
import { router } from "expo-router";
import { ScrollView } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import { useMutation } from "@tanstack/react-query";
import { addMember } from "@/api/member";
import { useMessage } from "@/context/MessageContext";

export default function AddMemberScreen() {
  const { showMessage } = useMessage();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: addMember,
    onSuccess: () => {
      showMessage({ type: "success", message: "Member added successfully!" });
      router.back();
    },
    onError: (error) => {
      showMessage({ type: "error", message: error.message });
    },
  });

  async function handleSubmit(data: any) {
    await mutateAsync(data);
  }

  return (
    <ScreenLayout>
      <ScrollView>
        <VStack space="lg">
          <Heading size={"3xl"}>Add Member</Heading>
          <Surface className="p-6">
            <DynamicForm
              fields={memberFormFields}
              onSubmit={handleSubmit}
              submitText="Add Member"
              isLoading={isPending}
            />
          </Surface>
        </VStack>
      </ScrollView>
    </ScreenLayout>
  );
}