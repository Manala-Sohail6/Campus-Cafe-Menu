
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>Rs. {price}</Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    marginTop: 5,
  },
  details: {
    fontSize: 14,
    marginTop: 5,
    color: '#666',
  },
});
