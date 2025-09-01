import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const Category = ({category,selectCategory,setselectCategory}) => {
  return (
    <TouchableOpacity  onPress={()=>setselectCategory(category)} style={[styles.categoryConatiner,selectCategory===category && {backgroundColor:'#E96E6E'}]}>
      <Text style={[styles.text,selectCategory===category && {color:'#ffffff'}]}>{category}</Text>
    </TouchableOpacity>
  )
}

export default Category

const styles = StyleSheet.create({
    categoryConatiner:{
        backgroundColor:'#e7dddfff',
        justifyContent:'center',
        alignItems:'center',
        padding:10,
        marginHorizontal:5,
        height:40,
        borderRadius:10,
        
    },
    text:{
color:'#6d696aff',
fontWeight:600,
    }
})