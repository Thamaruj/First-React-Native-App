import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function DashboardHome() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#8aae37ff' }}>
      <Text>Dashboard Home</Text>
      <Button title="Go to Settings" onPress={() => router.push('/dashboard/settings')} />
    </View>
  );
}
