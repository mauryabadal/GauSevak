import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function ModalScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
      <Text>This is a Modal!</Text>
      <Button title="Close" onPress={() => router.back()} />
    </View>
  );
}
