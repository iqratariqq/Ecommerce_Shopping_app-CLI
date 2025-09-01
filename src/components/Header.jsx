import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import React from "react";
import { useNavigation } from "@react-navigation/native";

const Header = ({ isCart }) => {
  const navigation=useNavigation();
  return (
    <View style={[styles.Container,isCart && { marginBottom:20} ]} >
        {isCart ? (
          <TouchableOpacity onPress={()=>(navigation.navigate('HOME'))}>

            <AntDesign name="left" size={25} color={"#E96E6E"} />
          </TouchableOpacity>
        ) : (
            <View style={styles.ImageContainer}>
          <Image  
            source={require("../Assests/logo.png")}
            style={styles.logoimage}
            />
            </View>
        )} 
        {isCart && <Text style={styles.text}>Your Cart</Text> }
      <View style={styles.ImageContainer}>
        <Image source={require("../Assests/dp.png")} style={styles.DpImage} />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  Container: {
    flexDirection: "row",
    justifyContent: "space-between",

    alignItems: "center",
    padding: 15,

  },
  ImageContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    width: 40,

    backgroundColor: "#e1d2d2ff",

    borderRadius: 20,
  },
  logoimage: {
    height: 60,
    width: 60,
  },
  DpImage: {
    height: 28,
    width: 30,
  },
  text:{
fontSize:18,
color:'#b15d62ff'


  }
});
