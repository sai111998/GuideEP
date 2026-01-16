import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { useSignIn } from "@clerk/clerk-expo";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Redirect } from "expo-router"; 
import { useAuth } from "@clerk/clerk-expo";

export default function SignIn() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();
  const { isSignedIn } = useAuth();
  
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  if (!isLoaded) return null;

  if (isSignedIn) {
    return <Redirect href="/(tabs)" />;
  }

  const onSignIn = async () => {
    const result = await signIn.create({
      identifier: email,
      password,
    });

    await setActive({ session: result.createdSessionId });
    
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Sign In</Text>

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

        <Button title="Sign In" onPress={onSignIn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                 // full screen
    justifyContent: "center", // vertical center
    alignItems: "center",     // horizontal center
    backgroundColor: "#fff",
  },
  card: {
    width: "85%",
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#f9f9f9",
    elevation: 4,            // Android shadow
    shadowColor: "#000",     // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
});
