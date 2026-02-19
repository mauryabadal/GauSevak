// screens/LoginScreen.js

import { useState } from 'react';
import { Button, CheckBox, Text, TextInput, View } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState(false);

  const handleLogin = () => {
    if (!confirm) {
      alert("Please confirm checkbox");
      return;
    }

    // Yaha backend API call hoga
    navigation.navigate("Dashboard", { user: email });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>GaSevak Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <CheckBox value={confirm} onValueChange={setConfirm} />
      <Text>Confirm</Text>

      <Button title="Login" onPress={handleLogin} />
      <Button title="Register" onPress={() => navigation.navigate("Register")} />
    </View>
  );
}
