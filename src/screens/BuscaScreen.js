import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity
} from 'react-native';

export default function BuscaScreen() {
  const [search, setSearch] = useState('');

  const dados = []; // <- você vai preencher depois (API ou banco)

  const filtrados = dados.filter(item =>
    item.titulo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Buscar</Text>

      <TextInput
        style={styles.input}
        placeholder="Buscar..."
        value={search}
        onChangeText={setSearch}
        placeholderTextColor="#999"
      />

      <FlatList
        data={filtrados}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <Text style={styles.textoItem}>{item.titulo}</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff5e6',
    padding: 20
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6d0707',
    textAlign: 'center',
    marginBottom: 20
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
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