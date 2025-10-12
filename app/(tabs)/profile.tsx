// app/(tabs)/profile.tsx
import { View, Text } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg font-bold text-green-600">
        This is your Profile Page!
      </Text>
    </View>
  );
}
