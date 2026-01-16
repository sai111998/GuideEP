import { View,Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function SignUp() {
  const { signUp, isLoaded } = useSignUp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router= useRouter();
  
  if (!isLoaded) return null;

  const onSignUp = async () => {
    try {
      await signUp.create({
        emailAddress: email,
        password,
      });

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      router.push("/auth/verify-email");

      Alert.alert("Check your email", "Verification code sent");
    } catch (err: any) {
      Alert.alert("Signup failed", err.errors?.[0]?.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button title="Sign Up" onPress={onSignUp} />
        <Text>Already have account?</Text>
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                     // takes full screen
    justifyContent: "center",     // vertical center
    alignItems: "center",         // horizontal center
    backgroundColor: "#fff",
  },
  card: {
    width: "85%",
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#f9f9f9",
    elevation: 4,                // Android shadow
    shadowColor: "#000",          // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
});
