
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
} from 'react-native';
import MenuCard from '../components/MenuCard';


export default function HomeScreen() {
  const cafeName = 'Campus Cafe';

  const menuItems = [  
   
  { id: '1', name: 'Burger', price: 250, details: 'Cheese burger' },
  { id: '2', name: 'Pizza', price: 500, details: 'Chicken pizza' },
  { id: '3', name: 'Sandwich', price: 200 },
  { id: '4', name: 'Fries', price: 150, details: 'Crispy fries' },
  { id: '5', name: 'Pasta', price: 350 },

  ];
  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);
  const handleAddToOrder = (price: number) => {
  setOrderCount(orderCount + 1);
  setTotal(total + price);
  
};
const handleClear = () => {
  setOrderCount(0);
  setTotal(0);
};
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{cafeName}</Text>

      <Text style={styles.count}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text>No items found</Text>
        }
       renderItem={({ item }) => (
  <MenuCard
    name={item.name}
    price={item.price}
    details={item.details}
    onPress={() => handleAddToOrder(item.price)}
  />
)}
      />
     <View style={styles.orderBox}>
  <Text style={styles.orderText}>
    Items: {orderCount}
  </Text>

  <Text style={styles.orderText}>
    Total: Rs. {total}
  </Text>

  <View style={styles.buttonBox}>
    <Button
      title="Clear Order"
      onPress={handleClear}
    />
  </View>
</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  count: {
    fontSize: 16,
    marginBottom: 15,
  },
  orderBox: {
  marginTop: 15,
  padding: 15,
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 12,
  backgroundColor: '#f8f8f8',
},

orderText: {
  fontSize: 17,
  fontWeight: 'bold',
  marginBottom: 8,
},

buttonBox: {
  alignSelf: 'flex-start',
  marginTop: 8,
},
  item: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

