import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity
} from 'react-native';

export default function FavoritosScreen() {
  const [favoritos, setFavoritos] = useState([]);

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Favoritos</Text>

      {favoritos.length === 0 ? (
        <Text style={styles.vazio}>
          Você ainda não tem favoritos.
        </Text>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item}>
              <Text style={styles.textoItem}>{item.titulo}</Text>
            </TouchableOpacity>
          )}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7e4',
    padding: 20
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#580000',
    textAlign: 'center',
    marginBottom: 20
  },

  vazio: {
    color: '#650000',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16
  },

  item: {
    backgroundColor: '#873a3a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },

  textoItem: {
    color: '#fff',
    fontSize: 16
  }
});