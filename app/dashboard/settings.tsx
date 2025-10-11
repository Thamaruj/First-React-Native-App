import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Settings() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',backgroundColor: '#2e9b5fff' }}>
      <Text>Dashboard Settings</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}
