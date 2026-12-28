import {
  View,
  Alert,
  BackHandler,
  Button,
  ActivityIndicator,
} from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { Link, useRouter } from "expo-router";
import { useRef, useState, useEffect } from "react";

import { formatTime } from "@/utils";
import { isAxiosError } from "axios";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm, Controller } from "react-hook-form";
import { Atom } from "lucide-react-native";

import { AuthStore } from "@/store/authStore";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import { authApi } from "@/api";
import {
  useToast,
  Toast,
  ToastTitle,
  ToastDescription,
} from "@/components/ui/toast";

const OTP_TIMEOUT_MS = 90 * 1000; // 90 seconds

const index = () => {
  const { setPasswordScreen, phone, token } = AuthStore();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const endTimeRef = useRef(Date.now() + OTP_TIMEOUT_MS); // 100,000 + 90,000
  const [timeLeft, setTimeLeft] = useState(() =>
    Math.ceil((endTimeRef.current - Date.now()) / 1000),
  ); // 2.1 -> 3, 2.7 -> 3

  useEffect(() => {
    const id = setInterval(() => {
      const diff = endTimeRef.current - Date.now(); // Calculate the difference in milliseconds
      setTimeLeft(Math.max(0, Math.ceil(diff / 1000))); // Convert milliseconds to seconds
    }, 500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (timeLeft > 0) {
        return true;
      }
      Alert.alert("Hold on!", "Are you sure you want to go back?", [
        {
          text: "Cancel",
          onPress: () => null,
          style: "cancel",
        },
        { text: "YES", onPress: () => router.back() },
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction,
    );

    return () => backHandler.remove();
  }, [timeLeft, router]);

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

  const handleOtpFilled = async (otp: string) => {
    setIsSubmitting(true);
    try {
      const res = await authApi.post("verify-otp", { phone, token, otp });
      console.log(res.data);
      setPasswordScreen(res.data.token);
      router.navigate("/verify/password");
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
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#ffffff", paddingHorizontal: 24 }}
    >
      <HStack className="mt-4 mb-5 items-center justify-end">
        <Atom size={32} color="#9bd8e8" />
        <Text className="ml-1 text-gray-700" bold size="lg">
          Fashion
        </Text>
      </HStack>
      <VStack space="md">
        <Heading className="leading-8" size="2xl">
          Verify OTP {"\n"}to Continue Registration
        </Heading>
        <Text className="text-gray-500">
          we sent a SMS OTP to your phone number.
        </Text>
      </VStack>
      <View style={{ width: "100%", marginTop: 24 }}>
        <OtpInput
          numberOfDigits={6}
          focusColor="#b9dce7"
          type="numeric"
          secureTextEntry={false}
          onFilled={handleOtpFilled}
          disabled={isSubmitting}
          theme={{
            containerStyle: {
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
            },
            pinCodeContainerStyle: {
              width: 38,
              height: 46,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#e5e7eb",
            },
            pinCodeTextStyle: {
              color: "#222222",
              fontSize: 20,
            },
            focusedPinCodeContainerStyle: {
              borderColor: "#b9dce7",
            },
            focusStickStyle: {
              backgroundColor: "#b9dce7",
            },
          }}
        />
      </View>
      {isSubmitting ? (
        <ActivityIndicator />
      ) : timeLeft > 0 ? (
        <Text style={{ fontSize: 14, color: "#737373", marginTop: 18 }}>
          Time remaining - {formatTime(timeLeft)}
        </Text>
      ) : (
        <Text
          onPress={() => {
            endTimeRef.current = Date.now() + OTP_TIMEOUT_MS; // Reset the timer
            setTimeLeft(Math.ceil(OTP_TIMEOUT_MS / 1000)); // Reset the time left
          }}
        >
          Resend OTP
        </Text>
      )}
    </SafeAreaView>
  );
};

export default index;
