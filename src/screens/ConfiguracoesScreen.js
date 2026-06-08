import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';

export default function ConfiguracoesScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* PERFIL */}
      <View style={styles.profile}>
        <Text style={styles.name}>Conta</Text>
      </View>

      {/* OPÇÕES */}
      <View style={styles.card}>

        <TouchableOpacity style={styles.item}>
        <Text style={styles.text}>Editar Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.text}>Privacidade</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.text}>Notificações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.text}>Alterar Senha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.item, { borderBottomWidth: 0 }]}>
          <Text style={[styles.text, { color: 'red' }]}>Sair</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff4e2'
  },


  name: {
    fontSize: 20,
    color: '#740000',
    fontWeight: 'bold',
    marginTop: 10
  },

  card: {
    backgroundColor: '#fdf6ef',
    margin: 20,
    borderRadius: 15,
    overflow: 'hidden'
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },

  text: {
    fontSize: 15,
    color: '#333'
  }
});

