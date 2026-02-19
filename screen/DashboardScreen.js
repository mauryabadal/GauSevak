// screens/DashboardScreen.js

import { Button, ScrollView, Text } from 'react-native';

export default function DashboardScreen({ route, navigation }) {
  const { user } = route.params;

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text>Welcome GaSevak: {user}</Text>

      <Text>Milk Yield</Text>
      <Text>Total Yield in Location</Text>
      <Text>Peak in Complete Location</Text>
      <Text>Total Period of Milking</Text>
      <Text>Highest in Every Month</Text>
      <Text>Total Day</Text>
      <Text>Morning</Text>
      <Text>Evening</Text>

      <Text>Insemination</Text>
      <Text>Dates</Text>
      <Text>Sire</Text>
      <Text>Pregnancy</Text>

      <Text>Annual Medical Checkup</Text>
      <Text>Annual Vaccination</Text>
      <Text>Annual Deworming</Text>

      <Button title="Logout" onPress={() => navigation.navigate("Login")} />
    </ScrollView>
  );
}
