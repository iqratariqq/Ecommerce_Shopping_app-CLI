import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Header from '../components/Header'
import LinearGradient from 'react-native-linear-gradient'
import CartCard from '../components/CartCard'

const Cart = ({route}) => {
  const selectProduct=route.params;
  return (
    
        <LinearGradient colors={["#f2e2f0ff", "#ffffff"]} style={styles.Container} >
      <Header isCart={true}/>
      <CartCard product={selectProduct}/>
      <TouchableOpacity style={styles.buttonStyle}>
        <Text>
          CheckOut
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  )
}

export default Cart

const styles = StyleSheet.create({
  Container:{flex:1},
  header:{
    marginBottom:50,
  },
  buttonStyle:{
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E96E6E",
    borderRadius: 5,
    padding: 10,
    margin: 10,
    marginTop: 70,
  }
})