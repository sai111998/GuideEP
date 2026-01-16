import { View, Button, StyleSheet } from "react-native";
import { useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect } from "react";

export default function Home() {
  const { isSignedIn, signOut } = useAuth();
  const router = useRouter();

  const getOrCreateUser = useMutation(api.users.getOrCreateUser);

  useEffect(() => {
    if (isSignedIn) {
      getOrCreateUser();
    }
  },[isSignedIn]);
  
  const goToSignIn = () => {
    router.push("/auth/sign-in");
  };

  const goToSignUp = () => {
    router.push("/auth/sign-up");
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace("/auth/sign-up");
  };

  return (
    <View style={styles.container}>
      {!isSignedIn ? (
        <>
          <Button title="Sign In" onPress={goToSignIn} />
          <View style={styles.space} />
          <Button title="Sign Up" onPress={goToSignUp} />
        </>
      ) : (
        <Button title="Sign Out" onPress={handleSignOut} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  space: {
    height: 12,
  },
});
