import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet, 
  Image
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View style={styles.container}>

      <Image
      source={require('../assets/personagens/logo.png')}
      style={styles.logo}
    />

      <Text style={styles.titulo}>
        OffCampus Hub
      </Text>

      <Text style={styles.subtitulo}>
        Entre para explorar o universo Off-Campus
      </Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
  style={styles.botao}
  onPress={() => navigation.replace('Aplicativo')}
>
  <Text style={styles.textoBotao}>Entrar</Text>
</TouchableOpacity>

      <Text style={styles.semConta}>
        Não tem conta?
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.criarConta}>
          Criar Conta
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#556080',
    justifyContent: 'center',
    padding: 30
  },

logo: {
  height: 200,
  alignSelf: 'center',
  marginBottom: 20,
  resizeMode: 'contain'
},

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10
  },

  subtitulo: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 40
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16
  },

  botao: {
    backgroundColor: '#19256c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  },

  semConta: {
    textAlign: 'center',
    marginTop: 25,
    color: '#ffffff',
    fontSize: 15
  },

  criarConta: {
    textAlign: 'center',
    marginTop: 8,
    color: '#f7e2cc',
    fontSize: 16,
    fontWeight: 'bold'
  }
});