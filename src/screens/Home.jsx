import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import Header from "../components/Header";
import Category from "../components/Category";
import EvilIcons from "react-native-vector-icons/EvilIcons";
import Products from "../components/Products";
import {Brands} from "../data/data";
import { useNavigation } from "@react-navigation/native";
const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const category = ["Tranding", "All", "New", "Men", "Women", "Kids"];
  const [products, setproducts] = useState(Brands);

  // const [isLiked,setisLiked]=useState(false)
  const handlelike = (item) => {
  
    const newProducts = products.map((prod) => {
      if ((prod.id === item.id )) {
        return {
          ...prod,
          isLiked: !prod.isLiked, 
        };
      }
      return prod; 
    });
    setproducts(newProducts)
  };

  return (
    <LinearGradient colors={["#f2e2f0ff", "#ffffff"]} style={styles.Container}>
      <Header />
      {/* product flat list */}
      <FlatList
        data={products}
        numColumns={2}
        ListHeaderComponent={
          <>
            <View style={styles.TextContainer}>
              <Text style={styles.text}>Match Your Styles</Text>
            </View>
            <View style={styles.inputContainer}>
              <EvilIcons name="search" size={30} color="grey" />
              <TextInput
                placeholder="Search"
                placeholderTextColor="grey"
                selectionColor="black"
                style={styles.input}
              />
            </View>
            {/* category list */}
            <View>
              <FlatList
                style={styles.flatlist}
                data={category}
                keyExtractor={(item) => item}
                horizontal={true}
                renderItem={({ item }) => (
                  <Category
                    category={item}
                    selectCategory={selectedCategory}
                    setselectCategory={setSelectedCategory}
                  />
                )}
              />
            </View>
          </>
        }
        keyExtractor={(item) => item.id.toString()}
        vertical={true}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (<Products item={item} handlelike={handlelike} />)}
        contentContainerStyle={{ paddingBottom: 5 }}
      />
    </LinearGradient>
  );
};
export default Home;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    padding: 20,
  },
  TextContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  text: {
    fontSize: 21,
    fontWeight: "bold",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fffBfC",
    borderRadius: 20,
    paddingHorizontal: 10,
    marginTop: 10,
  },
  input: {
    padding: 10,
    color: "black",
  },
  flatlist: {
    marginTop: 20,
  },
});
