import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/personagens/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.titulo}>Criar Conta</Text>

      <Text style={styles.subtitulo}>
        Preencha os dados para se cadastrar
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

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
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <Text style={styles.semConta}>
        Já tem conta?
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.criarConta}>
          Voltar para login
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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10
  },

  subtitulo: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30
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