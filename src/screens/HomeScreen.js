import React from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity
} from 'react-native';

const personagens = [
  {
    id: '1',
    nome: 'Garret Graham',
    imagem: require('../assets/personagens/graham.jpg')
  },
  {
    id: '2',
    nome: 'Hannah Wells',
    imagem: require('../assets/personagens/hanna.jpg')
  },
  {
    id: '3',
    nome: 'Dean Di Laurentis',
    imagem: require('../assets/personagens/dean.jpg')
  },
  {
    id: '4',
    nome: 'Allie Hayes',
    imagem: require('../assets/personagens/allie.jpg')
  }
];

const livros = [
  {
    id: '1',
    titulo: 'O Acordo',
    imagem: require('../assets/livros/acordo.jpg')
  },
  {
    id: '2',
    titulo: 'O Erro',
    imagem: require('../assets/livros/erro.jpg')
  },
  {
    id: '3',
    titulo: 'O Jogo',
    imagem: require('../assets/livros/jogo.jpg')
  },
  {
    id: '4',
    titulo: 'A Conquista',
    imagem: require('../assets/livros/conquista.jpg')
  }
];

export default function HomeScreen({navigation}) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.areaCabecalho}>
  <Text style={styles.titulo}>
    Bem-vindo ao OffCampus Hub
  </Text>

  <Text style={styles.sub}>
    Explore o universo da saga Off-Campus, seus
    personagens inesquecíveis e histórias
    apaixonantes!
  </Text>
</View>

      <View style={styles.linhaTitulo}>
  <Text style={styles.subtitulo}>
    Personagens em Destaque
  </Text>

  <TouchableOpacity
    onPress={() => navigation.navigate('Personagens')}
  >
    <Text style={styles.verTodos}>
      Ver Todos
    </Text>
  </TouchableOpacity>
</View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={personagens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardPersonagem}>
            <Image
              source={item.imagem}
              style={styles.imagemPersonagem}
            />

            <Text style={styles.textoCard}>
              {item.nome}
            </Text>
          </View>
        )}
      />

      <Text style={styles.subtitulo}>
        Livros da Saga
      </Text>

      <View style={styles.gridLivros}>
  {livros.map((livro) => (
    <TouchableOpacity
      key={livro.id}
      style={styles.cardLivro}
      onPress={() => navigation.navigate('Livro', { livro })}
    >
      <Image source={livro.imagem} style={styles.imagemLivro} />
      <Text style={styles.textoCard}>{livro.titulo}</Text>
    </TouchableOpacity>
  ))}
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff1de',
    paddingTop: 50,
    paddingHorizontal: 20
  },

  areaCabecalho: {
  backgroundColor: '#384f77',
  marginHorizontal: -20, // ocupa toda a largura
  marginTop: -50,        // sobe até o topo
  paddingTop: 50,
  paddingHorizontal: 20,
  paddingBottom: 25,
  marginBottom: 20
},

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
    marginBottom: 25
  },

   sub: {
    fontSize: 16,
    textAlign: 'center',
    color: '#ffffff',
    marginBottom: 30
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A3B31',
    marginTop: 20,
    marginBottom: 10
  },

  linhaTitulo: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 20,
  marginBottom: 10
},

verTodos: {
  color: '#8B5E3C',
  fontWeight: 'bold',
  fontSize: 14
},

  cardPersonagem: {
    alignItems: 'center',
    marginRight: 50
  },

  imagemPersonagem: {
    width: 120,
    height: 160,
    borderRadius: 10
  },

  gridLivros: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  cardLivro: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 20
  },

  imagemLivro: {
    width: 130,
    height: 190,
    borderRadius: 10
  },

  textoCard: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 14,
    color: '#4A3B31'
  }
});