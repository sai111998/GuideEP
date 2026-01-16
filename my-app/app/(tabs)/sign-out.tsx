import { useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Button } from "react-native";

export default function GoToSignup() {
  const { signOut } = useAuth();
  const router = useRouter();

  const handleGoToSignup = async () => {
    await signOut();                  // 🔑 end session
    router.replace("/auth/sign-in");  // ✅ now allowed
  };

  return <Button title="Go to Sign Up" onPress={handleGoToSignup} />;
}
