/*Personagens

Garret Graham
Hannah Wells

Dean Di Laurentis
Allie Hayes

John Logan
Grace Ivers

John Tucker
Sabrina James

usar FlatList
numColumns={2}*/
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image
} from 'react-native';

const personagens = [
  {
    id: '1',
    nome: 'Garret Graham',
    descricao: 'Capitão do time de hóquei da Universidade Briar. Confiante, carismático e extremamente determinado, Garrett conquista a todos com seu senso de humor e lealdade aos amigos.',
    imagem: require('../assets/personagens/graham.jpg')
  },
  {
    id: '2',
    nome: 'Hannah Wells',
    descricao: 'Estudante de música talentosa e apaixonada pelo que faz. Hannah é inteligente, independente e enfrenta seus desafios com muita coragem e determinação.',
    imagem: require('../assets/personagens/hanna.jpg')
  },
  {
    id: '3',
    nome: 'Dean Di Laurentis',
    descricao: 'Conhecido por seu charme e confiança, Dean é um dos jogadores mais populares de Briar. Por trás da fama de conquistador, esconde um coração generoso e divertido.',
    imagem: require('../assets/personagens/dean.jpg')
  },
  {
    id: '4',
    nome: 'Allie Hayes',
    descricao: 'Espontânea, divertida e cheia de personalidade, Allie é estudante de teatro e adora viver novas experiências. Sua energia contagiante ilumina qualquer ambiente.',
    imagem: require('../assets/personagens/allie.jpg')
  },
  {
    id: '5',
    nome: 'John Logan',
    descricao: 'Talentoso jogador de hóquei e amigo fiel, Logan enfrenta conflitos internos enquanto busca encontrar seu próprio caminho e superar seus medos.',
    imagem: require('../assets/personagens/logan.jpg')
  },
  {
    id: '6',
    nome: "Grace Ivers",
    descricao: 'Inteligente, gentil e apaixonada por leitura, Grace demonstra que a verdadeira força está na confiança e na capacidade de acreditar em si mesma.',
    imagem: require('../assets/personagens/grace.jpg')
  },
  {
    id: '7',
    nome: "John Tucker",
    descricao: 'Brincalhão, extrovertido e muito querido pelos amigos, Tucker é um atleta dedicado que valoriza a amizade e o amor acima de tudo.',
    imagem: require('../assets/personagens/tcker.jpg')
  },
  {
    id: '8',
    nome: "Sabrina James",
    descricao: 'Ambiciosa e determinada, Sabrina sonha em construir um futuro brilhante. Sua inteligência e persistência a tornam uma inspiração para quem a conhece.',
    imagem: require('../assets/personagens/sabrina.jpg')
  }
];

export default function PersonagensScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={personagens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={item.imagem}
              style={styles.imagem}
            />

            <View style={styles.info}>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <Text style={styles.descricao}>
                {item.descricao}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff1de',
    padding: 15
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3
  },

  imagem: {
    width: 100,
    height: 130,
    borderRadius: 10
  },

  info: {
    flex: 1,
    marginLeft: 15
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#800020',
    marginBottom: 8
  },

  descricao: {
    fontSize: 14,
    color: '#4A3B31',
    lineHeight: 20
  }
});