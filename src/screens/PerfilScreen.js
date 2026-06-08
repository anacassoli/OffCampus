import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity
} from 'react-native';

export default function PerfilScreen() {

  const favoritos = [
    { id: '1', titulo: 'Dean Di Laurents', img: require('../assets/personagens/dean.jpg') },
    { id: '2', titulo: 'O Acordo', img: require('../assets/livros/acordo.jpg') },
  ];

  return (
    <View style={styles.container}>

     <View style={styles.areaCabecalho}>
      <Image
        source={require('../assets/integrante.anaclara.jpeg')}
        style={styles.avatar}
      />
      </View>

      {/* INFO PRINCIPAL */}
      <View style={styles.infoArea}>
        <Text style={styles.nome}>Ana Clara</Text>
        <Text style={styles.sub}>Membro de OffCampus Hub</Text>
      </View>

      {/* CARD INFOS */}
      <View style={styles.card}>
        <Text style={styles.label}>Nome Completo</Text>
        <Text style={styles.value}>Ana Clara Borges Cassoli</Text>

        <Text style={[styles.label, { marginTop: 15 }]}>E-mail</Text>
        <Text style={styles.value}>anaborgescassoli@gmail.com</Text>
      </View>

      {/* FAVORITOS */}
      <View style={styles.card}>
  <Text style={styles.label}>Favoritos</Text>

  <FlatList
    data={favoritos}
    horizontal
    showsHorizontalScrollIndicator={false}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{ marginTop: 10 }}
    renderItem={({ item }) => (
      <View style={styles.favItem}>
        <Image source={item.img} style={styles.favImg} />
        <Text style={styles.favText}>{item.titulo}</Text>
      </View>
    )}
  />
</View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4f5b75'
  },

  areaCabecalho: {
  backgroundColor: '#821a1a',
  marginHorizontal: -20, // ocupa toda a largura
  marginTop: -50,        // sobe até o topo
  paddingTop: 50,
  paddingHorizontal: 20,
  paddingBottom: 25,
  marginBottom: 20
},

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 40,
    alignSelf: 'center',
    borderWidth: 3,
    borderColor: '#fff'
  },

  infoArea: {
    alignItems: 'center',
    marginTop: 10
  },

  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff'
  },

  sub: {
    fontSize: 14,
    color: '#ddd',
    marginTop: 5
  },

  card: {
    backgroundColor: '#f3efe7',
    margin: 20,
    padding: 20,
    borderRadius: 15
  },

  label: {
    fontSize: 14,
    color: '#555',
    fontWeight: 'bold'
  },

  value: {
    fontSize: 16,
    marginTop: 3,
    color: '#3b0000'
  },

  favCard: {
    backgroundColor: '#fff',
    marginLeft: 15,
    padding: 10,
    borderRadius: 12,
    alignItems: 'center'
  },

  favImg: {
    width: 80,
    height: 80,
    borderRadius: 10
  },

  favText: {
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center'
  }
});