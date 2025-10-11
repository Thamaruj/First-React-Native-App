import { Text, View, Button, StatusBar } from "react-native";
import { useRouter } from 'expo-router';


export default function Index() {
    const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Hello World</Text>
      <Button title="Go to About" onPress={() => router.push('/about')} />

            <Button
        title="Go to Dashboard"
        onPress={() => router.push('/dashboard/index')}
      />

      <StatusBar barStyle="dark-content" />   
      
    </View>
  );
}
