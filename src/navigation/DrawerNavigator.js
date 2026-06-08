/*Drawer
│
├── Início
├── Personagens
├── O Acordo
├── O Erro
├── O Jogo
├── A Conquista
├── Favoritos
├── Configurações
└── Sair*/

import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TabNavigator from './TabNavigator';
import PersonagensScreen from '../screens/PersonagensScreen';
import LivroScreen from '../screens/LivroScreen';
import ConfiguracoesScreen from '../screens/ConfiguracoesScreen';
import LoginScreen from '../screens/LoginScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
    
    
    screenOptions={{
      headerStyle: {
    backgroundColor: '#800020'
  },
  headerTintColor: '#FFFFFF',

  drawerStyle: {
    backgroundColor: '#122f4d'
  },

  drawerActiveTintColor: '#fff5d9',
  drawerInactiveTintColor: '#ffffff'
}}
  >

      <Drawer.Screen
        name="OffCampus Hub"
        component={TabNavigator}
      />

      <Drawer.Screen
        name="Personagens"
        component={PersonagensScreen}
      />

      <Drawer.Screen
        name="O Acordo"
        component={LivroScreen}
        initialParams={{ livro: 'O Acordo' }}
      />

      <Drawer.Screen
        name="O Erro"
        component={LivroScreen}
        initialParams={{ livro: 'O Erro' }}
      />

      <Drawer.Screen
        name="O Jogo"
        component={LivroScreen}
        initialParams={{ livro: 'O Jogo' }}
      />

      <Drawer.Screen
        name="A Conquista"
        component={LivroScreen}
        initialParams={{ livro: 'A Conquista' }}
      />

      <Drawer.Screen
        name="Configurações"
        component={ConfiguracoesScreen}
      />
      
      <Drawer.Screen
  name="Sair"
  component={LoginScreen}
  options={{
    drawerLabelStyle: { color: '#ff4d4d' },
}}
/>

    </Drawer.Navigator>
  );
}