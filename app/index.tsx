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
        backgroundColor: "#032f4edd",
      }}
    >
      <Text>Hello World</Text>
      <Button title="Go to About" onPress={() => router.push('/about')} />

      <View style={{ marginTop: 10 }}>
        <Button title="Go to Dashboard Settings" onPress={() => router.push('/dashboard/settings')} />
      </View>

 
      <View style={{ marginTop: 10 }}>
          <Button
            title="Go to Dashboard"
            onPress={() => router.push('/dashboard')} //Even though this is underlined, it works
          />
      </View>


      <StatusBar barStyle="dark-content" />   
      
    </View>
  );
}
