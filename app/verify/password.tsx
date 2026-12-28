import { useState } from "react";
import { useRouter } from "expo-router";
import { isAxiosError } from "axios";
import { ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useForm, Controller } from "react-hook-form";
import { ActivityIndicator } from "react-native";

import { AuthStore } from "@/store/authStore";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import {
  FormControl,
  FormControlLabel,
  FormControlHelper,
  FormControlHelperText,
  FormControlLabelText,
} from "@/components/ui/form-control";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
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

export default function Password() {
  const router = useRouter();
  const { logIn, phone, token } = AuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleShowPassword = () => setShowPassword((prev) => !prev);
  const handleShowConfirmPassword = () =>
    setShowConfirmPassword((prev) => !prev);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const handleAlert = (title: string, description: string) => {
    Alert.alert(title, description, [
      {
        text: "Cancel",
        onPress: () => null,
        style: "cancel",
      },
      { text: "go to Login", onPress: () => router.back() },
    ]);
  };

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
    if (data.password !== data.confirmPassword) {
      handleToast("Password mismatch", "Both password must match");
      setIsSubmitting(false);
      return;
    }
    try {
      const res = await authApi.post("confirm-password", {
        phone,
        token,
        password: data.password,
      });
      console.log(res.data);
      logIn({
        accessToken: res.data.token,
        refreshToken: res.data.refreshToken,
        randToken: res.data.randToken,
      });
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response?.data?.message);
        handleAlert(
          "registration failed",
          error.response?.data?.message ||
            "something went wrong, please try again later",
        );
      } else {
        handleToast(
          "registration failed",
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
            Confirm Password {"\n"}to complete Registration
          </Heading>
          <Text className="text-gray-500" bold>
            Both password must match and be 8 digits long.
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
                <FormControlLabelText>Password</FormControlLabelText>
              </FormControlLabel>

              <Controller
                control={control}
                rules={{
                  required: {
                    value: true,
                    message: "Please enter your password",
                  },
                  minLength: {
                    value: 8,
                    message: "Please enter a valid password",
                  },
                  maxLength: {
                    value: 8,
                    message: "Please enter a valid password",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input className="h-16 rounded-lg border-gray-200">
                    <InputField
                      type={showPassword ? "text" : "password"}
                      placeholder="********"
                      onBlur={onBlur}
                      value={value}
                      onChangeText={onChange}
                      inputMode="numeric"
                      maxLength={8}
                    />
                    <InputSlot className="pr-3" onPress={handleShowPassword}>
                      <InputIcon as={showPassword ? EyeOffIcon : EyeIcon} />
                    </InputSlot>
                  </Input>
                )}
                name="password"
              />
              {errors.password && (
                <Text className="text-red-500">{errors.password.message}</Text>
              )}

              <FormControlHelper>
                <FormControlHelperText>Must be 8 digits</FormControlHelperText>
              </FormControlHelper>

              <FormControlLabel>
                <FormControlLabelText>Confirm Password</FormControlLabelText>
              </FormControlLabel>

              <Controller
                control={control}
                rules={{
                  required: {
                    value: true,
                    message: "Please enter your password",
                  },
                  minLength: {
                    value: 8,
                    message: "Please enter a valid password",
                  },
                  maxLength: {
                    value: 8,
                    message: "Please enter a valid password",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input className="h-16 rounded-lg border-gray-200">
                    <InputField
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="********"
                      onBlur={onBlur}
                      value={value}
                      onChangeText={onChange}
                      inputMode="numeric"
                      maxLength={8}
                    />
                    <InputSlot
                      className="pr-3"
                      onPress={handleShowConfirmPassword}
                    >
                      <InputIcon
                        as={showConfirmPassword ? EyeOffIcon : EyeIcon}
                      />
                    </InputSlot>
                  </Input>
                )}
                name="confirmPassword"
              />
              {errors.confirmPassword && (
                <Text className="text-red-500">
                  {errors.confirmPassword.message}
                </Text>
              )}

              <FormControlHelper>
                <FormControlHelperText>Must be 8 digits</FormControlHelperText>
              </FormControlHelper>
            </VStack>
          </FormControl>
          <Button
            className="mt-3 h-13 rounded-lg bg-sky-600 text-white"
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="blue" />
            ) : (
              <ButtonText className="text-lg font-bold">Submit</ButtonText>
            )}
          </Button>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}
