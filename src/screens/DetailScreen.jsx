import { Button, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Header from "../components/Header";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

const DetailScreen = ({ route }) => {
  const sizes = ["XL", "X", "M", "S"];
  const colors = ["#cd6565ff", "#2b2929ff", "#88ad", "#cb72c3ff"];
  const navigation = useNavigation();

  const [isSelectedSize, setisSelectedSize] = useState("");
  const [isSelectedColor, setisSelectedColor] = useState("");

  const [selectProduct,setselectedProducts]=useState("")

  const { item } = route.params;
  const handleSubmit=()=>{
    if(!isSelectedColor || !isSelectedSize){
      return alert("Please select both size and color");
    }
    else{

      const product={
        ...item,
        selectedSize: isSelectedSize,
        selectedColor: isSelectedColor,
      }

      navigation.navigate("CART",product)
    }
  }

  return (
    <LinearGradient colors={["#f2e2f0ff", "#ffffff"]} style={styles.Container}>
      <Header />
      <View style={styles.card}>
        <Image
          source={item.image}
          style={styles.imageContainer}
          resizeMode="contain"
        />
      </View>
      <View style={styles.detailContainer}>
        <Text style={styles.text}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <View>
        <Text style={styles.size}>Size</Text>

        <View style={styles.sizeContainer}>
          {sizes.map((size) => (
            <TouchableOpacity
              key={size}
              onPress={() => setisSelectedSize(size)}
            >
              {isSelectedSize === size ? (
                <Text style={[styles.sizeOption, { color: "#E96E6E" }]}>
                  {size}
                </Text>
              ) : (
                <Text style={styles.sizeOption}>{size}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View>
        <Text style={styles.size}>Color</Text>
        <View style={styles.colorContainer}>
          {colors.map((mycolor) => (
            <TouchableOpacity
              onPress={() => setisSelectedColor(mycolor)}
              style={[
                isSelectedColor === mycolor && {
                  borderWidth: 2,
                  borderColor: mycolor,
                  borderRadius: 25,
                  padding: 2,
                },
              ]}
              key={mycolor}
            >
              <View style={[{ backgroundColor: mycolor }, styles.mycolor]} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <TouchableOpacity onPress={() => handleSubmit()} style={styles.buttonStyle} >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Add to Cart</Text>
      </TouchableOpacity>

    </LinearGradient>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
  },
  card: {
    backgroundColor: "#f0e6efff",
    padding: 10,
    elevation: 2,
  },

  imageContainer: {
    height: 350,
    width: "100%",
  },
  detailContainer: {
    flexDirection: "row",
    margin: 10,
    justifyContent: "space-between",
  },
  text: {
    textAlign: "left",
    marginLeft: 4,
    color: "#6d696aff",
    fontWeight: "bold",
    fontSize: 17,
  },
  price: {
    textAlign: "left",
    marginLeft: 4,
    color: "#8a8788ff",
    fontWeight: "bold",
    fontSize: 17,
  },
  size: {
    textAlign: "left",
    marginLeft: 4,
    color: "#504b4dff",
    fontWeight: "bold",
    fontSize: 17,
  },
  sizeOption: {
    fontSize: 15,
    color: "#504b4dff",
    fontWeight: "bold",
    padding: 10,
  },
  sizeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 50,
  },

  mycolor: {
    width: 45,
    height: 45,
    borderRadius: 22,
    padding: 5,
  },
  colorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
  },
  buttonStyle:{
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E96E6E",
    borderRadius: 5,
    padding: 10,
    margin: 10,
    marginTop: 20,
  }
});
