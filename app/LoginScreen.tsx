import { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, TextInput, Platform, Alert, Switch } from 'react-native'
import styles from './styles';
import { router } from 'expo-router';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [show, setShow] = useState(true);
  const [match, setMatch] = useState(false);
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false)
  const checkDetails = () =>{
    if(username === "" || email === "" || pwd === ""){
      if(Platform.OS === "web") window.alert("You have one or more fields empty. Please fill in all fields.");
      else{
        Alert.alert(
          "Empty Fields Detected",
          "You have one or more fields empty. Please fill in all fields."
        );
      }
      return;
    }
    else{
      setMatch(true);
      setMessage("This user exists.");
      setVisible(true)
    }
  }
  return (
    <View style={styles.view}>
      <View style={styles.horizontalView}>
        <Text>Username: </Text>
        <TextInput
          placeholder="Username"
          placeholderTextColor="#808080"
          style={styles.textInput}
          textContentType='username'
          onChangeText={(value) => {setUsername(value); setVisible(false);}}
        />
      </View>
      <View style={styles.horizontalView}>
        <Text>Email: </Text>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#808080"
          style={styles.textInput}
          textContentType='emailAddress'
          onChangeText={(value) => {setEmail(value); setVisible(false);}}
        />
      </View>
      <View style={styles.horizontalView}>
        <Text>Password: </Text>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#808080"
          style={styles.textInput}
          textContentType='password'
          secureTextEntry={!show}
          onChangeText={(value) => {setPwd(value); setVisible(false);}}
        />
      </View>
      <View style={styles.horizontalView}>
        <Text>Show Password </Text>
        <Switch
          value={show}
          onValueChange={() => {setShow(!show)}}
        />
      </View>
      <View style={[styles.horizontalView, {display: visible ? "flex" : "none"}]}>
        <MaterialIcons
          name={match ? "check" : "close"}
          color={match ? "green" : "red"}
          size={25}
        />
        <Text style={{marginLeft: 3}}>{message}</Text>
      </View>
      <View style={styles.horizontalView}>
        <TouchableOpacity style={styles.button} onPress={() => {router.replace("./")}}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity> 
        <TouchableOpacity style={styles.button} onPress={() => {checkDetails();}}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}