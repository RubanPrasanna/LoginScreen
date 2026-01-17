import { View, Text, FlatList } from "react-native";
import styles from './styles';
import { useEffect, useState } from "react";

interface User {
  id: number;
  username: string;
  email: string;
}

export default function LoginDetails() {
  const [data, setData] = useState<User[]>([]);
  useEffect(() => {
    fetch('http://192.168.10.1:3000/users')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.error(error));
  }, []);
  return (
    <View style={styles.view}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.username}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
    </View>
  )
}