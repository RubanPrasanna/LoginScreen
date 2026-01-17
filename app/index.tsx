import { router } from "expo-router";
import { Text, View, Image, TouchableOpacity } from "react-native";
import styles from './styles';

export default function Index() {
  return (
    <View style={styles.view}>
      <Image 
        style={styles.image}
        source={require('../assets/images/airplane.jpg')}
      />
      <Text style={styles.title}>Welcome to SkyView Airlines website!</Text>
      <TouchableOpacity style={styles.button} onPress={() => {router.replace("../LoginScreen")}}>
        <Text style={[styles.buttonText, {fontSize: 20}]}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}