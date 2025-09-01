import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Entypo from "react-native-vector-icons/Entypo";
import { useNavigation } from "@react-navigation/native";

const Products = ({ item, handlelike }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity  onPress={()=>navigation.navigate("PRODUCT_DETAILS", {item})} style={styles.Container}>
      <Image
        source={item.image}
        style={{ height: 270, width: "100%", marginBottom: 3 }}
      />
      <Text style={styles.text}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <TouchableOpacity
        onPress={() => {
          handlelike(item);
        }}
        style={styles.like}
      >
        {item?.isLiked ? (
          <Entypo name="heart" size={24} color="#dc5656ff" />
        ) : (
          <Entypo name="heart-outlined" size={24} color="#e58585ff" />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default Products;
const styles = StyleSheet.create({
  Container: {
    flex: 1,
    height: 320,
    width: "50%",
    marginBottom: 10,
    marginTop: 20,
    marginHorizontal: 5,
    justifyContent: "center",
    backgroundColor: "#f4ecf2ff",
    overflow: "hidden",
    elevation: 3,
    borderRadius: 5,
  },
  text: {
    textAlign: "left",
    marginLeft: 4,
    color: "#6d696aff",
    fontWeight: "bold",
    paddingVertical: 0,
  },
  price: {
    textAlign: "left",
    marginLeft: 4,
    color: "#8a8788ff",
    fontWeight: "bold",
    paddingVertical: 0,
  },
  like: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    height: 28,
    width: 28,
    borderRadius: 14,
    elevation: 3,
    justifyContent: "center",
    alignItems: "center",
  },
});
