import { useState } from "react";
import { isAxiosError } from "axios";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useForm, Controller } from "react-hook-form";
import { ActivityIndicator } from "react-native";
import { Link, useRouter } from "expo-router";

import { AuthStore } from "@/store/authStore";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "@/components/ui/form-control";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Button, ButtonText } from "@/components/ui/button";
import { authApi } from "@/api";
import {
  useToast,
  Toast,
  ToastTitle,
  ToastDescription,
} from "@/components/ui/toast";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

export default function Register() {
  const { setOtpScreen } = AuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      phone: "",
    },
  });

  const toast = useToast();
  const [toastId, setToastId] = useState(0);

  const handleToast = (title: string, description: string) => {
    if (!toast.isActive(toastId.toString())) {
      showNewToast(title, description);
    }
  };
  const showNewToast = (title: string, description: string) => {
    const newId = Math.random();
    setToastId(newId);
    toast.show({
      id: newId.toString(),
      placement: "bottom",
      duration: 2000,
      render: ({ id }) => {
        const uniqueToastId = "toast-" + id;
        return (
          <Toast nativeID={uniqueToastId} action="error" variant="outline">
            <ToastTitle>{title}</ToastTitle>
            <ToastDescription>{description}</ToastDescription>
          </Toast>
        );
      },
    });
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const res = await authApi.post("register", { phone: data.phone });
      const { phone, token } = res.data;
      console.log(res.data);
      setOtpScreen(phone, token);
      router.navigate("/verify");
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response?.data?.message);
        handleToast(
          "Register failed",
          error.response?.data?.message ||
            "something went wrong, please try again later",
        );
      } else {
        handleToast(
          "Register failed",
          "something went wrong, please try again later",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <SafeAreaView>
      <ScrollView className="ml-4">
        <HStack className="mt-3 mr-4 items-center justify-end">
          <Image
            style={[{ width: 56, height: 56, borderRadius: 28 }]}
            source={require("@/assets/images/w.png")}
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
          />
          <Text bold size="lg">
            Fashion
          </Text>
        </HStack>
        <VStack space="lg">
          <Heading className="leading-6" size="3xl">
            Sing up {"\n"}to create your account
          </Heading>
          <Text className="text-gray-500" bold>
            Already have an account? {" "}
            <Link href="/login">
            <Text className="text-sky-600 underline">Sign In</Text>
            </Link>
          </Text>
        </VStack>
        <VStack className="mt-6 mr-3" space="xl">
          <FormControl
            // isInvalid={isInvalid}
            isDisabled={false}
            isReadOnly={false}
            isRequired={false}
          >
            <VStack space="md">
              <FormControlLabel>
                <FormControlLabelText>Phone Number</FormControlLabelText>
              </FormControlLabel>
              <Controller
                control={control}
                rules={{
                  required: {
                    value: true,
                    message: "Please enter your phone number",
                  },
                  pattern: {
                    value: /^09[0-9]{9}$/,
                    message: "Please enter a valid phone number",
                  },
                  minLength: {
                    value: 7,
                    message: "Please enter a valid phone number",
                  },
                  maxLength: {
                    value: 12,
                    message: "Please enter a valid phone number",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input className="h-16 rounded-lg border-gray-300">
                    <InputField
                      placeholder="09*********"
                      onBlur={onBlur}
                      value={value}
                      onChangeText={onChange}
                      maxLength={12}
                      inputMode="numeric"
                    />
                  </Input>
                )}
                name="phone"
              />
              {errors.phone && (
                <Text className="text-red-500">{errors.phone.message}</Text>
              )}
            </VStack>
          </FormControl>
          <Button
            className="mt-3 h-13 rounded-lg bg-sky-600 text-white"
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="sky" />
            ) : (
              <ButtonText className="text-lg font-bold">Sign Up</ButtonText>
            )}
          </Button>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}
