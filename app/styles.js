import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  view: {
    flex: 1,
    backgroundColor: '#00B5E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  horizontalView: {
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 3,
  },
  image: {
    width: '20%',
    height: '20%',
  },
  title: {
    marginTop: 10,
    fontSize: 20,
  },
  button: {
    borderWidth: 3,
    marginHorizontal: 5,
    marginVertical: 5,
    backgroundColor: '#FFD700',
  },
  buttonText: {
    marginHorizontal: 15,
    marginVertical: 3
  },
  textInput: {
    borderWidth: 2,
    marginHorizontal: 3,
    backgroundColor: "white"
  }
});

export default styles;