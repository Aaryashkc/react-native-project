import "@/global.css";
import { Button } from "@react-navigation/elements";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>

      <Link
        href="/omboarding"
        className="text-white mt-4 bg-primary p-4 rounded-lg "
      >
        Go to Onboarding
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="text-white mt-4 bg-primary p-4 rounded-lg "
      >
        Go to Sign In
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="text-white mt-4 bg-primary p-4 rounded-lg "
      >
        Go to Sign Up
      </Link>
      <Link
        href="/subscriptions/spotify"
        className="text-white mt-4 bg-primary p-4 rounded-lg "
      >
        Spotify Subscription
      </Link>
      <Link
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "claude" },
        }}
        className="text-white mt-4 bg-primary p-4 rounded-lg "
      >
        Claude Subscription
      </Link>
    </View>
  );
}
