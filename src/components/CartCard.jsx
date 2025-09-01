import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
const CartCard = ({ product }) => {
  const selectedProducts = product;
  return (
    <View>
      <View style={styles.container}>
        <Image source={selectedProducts.image} style={styles.image} />
        <View>
          <TouchableOpacity>
            <AntDesign name="delete" style={styles.trash} size={18} />
          </TouchableOpacity>

          <View style={styles.textContainer}>
            <Text style={styles.text}> {selectedProducts.name}</Text>
            <Text style={styles.text}>{selectedProducts.price}</Text>
          </View>
          <View style={[styles.textContainer, { margin: 30, gap: 50 }]}>
            <Text style={styles.text}> {selectedProducts.selectedSize}</Text>
            <Text
              style={[
                styles.color,
                { backgroundColor: selectedProducts.selectedColor },
              ]}
            />
          </View>
        </View>
      </View>
      <View style={[styles.textContainer, styles.detailContainer]}>
        <Text>Price:</Text>
        <Text>{selectedProducts.price}</Text>
      </View>
      <View
        style={[
          styles.textContainer,
          styles.detailContainer,
          { marginTop: 5 },
        ]}
      >
        <Text>Shipping:</Text>
        <Text>20$</Text>
      </View>
      <View style={styles.line} />
<View
  style={[
    styles.textContainer,
    styles.detailContainer,
    { marginTop: 5 },
  ]}
>
  <Text>Total:</Text>
  <Text>
    {parseInt(selectedProducts.price) + 20}$
  </Text>
</View>

    </View>
  );
};

export default CartCard;

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginTop: 20,
    backgroundColor: "#fbf6faff",
    alignItems: "center",
    flexDirection: "row",
    marginHorizontal: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ded5d9ff",
  },
  image: {
    width: 90,
    height: 149,
  },
  detailContainer: {
    justifyContent: "space-between",
    marginTop: 30,
  },
  textContainer: {
    flexDirection: "row",
    margin: 10,
    gap: 30,
  },
  text: {
    color: "#8c8888ff",
  },
  color: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  trash: {
    marginInlineStart: 185,
    color: "red",
  },
  line: {
    height:1,
    width:'100%',
    backgroundColor:'#cbbfbfff',
    margin:10,
    marginRight:13
  },
});
