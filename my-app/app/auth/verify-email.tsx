import { View, TextInput, Button, Alert, StyleSheet, Text } from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { useState } from "react";
import { useRouter } from "expo-router";
 

export default function VerifyEmail() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const [code, setCode] = useState("");
  const router = useRouter();


  if (!isLoaded) return null;

  const onVerify = async () => {
    try {
      const result = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (result.status === "complete") {
        //activate session
        await setActive({ session: result.createdSessionId });
        
        // ✅ go to home AFTER success
        router.push("/auth/sign-in"); 
      }
    } catch (err: any) {
      Alert.alert("Verification failed", err.errors?.[0]?.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify your email</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={code}
        onChangeText={setCode}
      />

      <Button title="Verify" onPress={onVerify} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 22,
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
  },
});
