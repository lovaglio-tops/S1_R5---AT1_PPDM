// Importa a barra de status do Expo
import { StatusBar } from 'expo-status-bar';

// Hook de gerenciamento de estado
import { useState } from 'react';

// Componentes de interface do React Native
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

// Hook para navegação entre telas
import { useNavigation } from '@react-navigation/native';

// Configuração da API
import api from '../../api/api';

// Componente da tela de inclusão de categoria
export default function CategoriaScreenIncluir() {

  // Hook de navegação
  const navigation = useNavigation();

  // Estado que armazena o nome da categoria
  const [nomeCategoria, setNomeCategoria] = useState('');

  // Função responsável por salvar a categoria
  async function salvar() {

    // Valida se o nome foi informado corretamente
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert(
        'Atenção',
        'Informe corretamente o nome'
      );
      return;
    }

    try {

      // Envia os dados para a API
      await api.post('/categoria', {
        nome: nomeCategoria
      });

      // Exibe mensagem de sucesso
      Alert.alert(
        'Sucesso',
        'Categoria cadastrada'
      );

      // Retorna para a tela anterior
      navigation.goBack();

    } catch (error) {

      // Exibe mensagem de erro caso ocorra falha
      Alert.alert(
        'Erro',
        error.response?.data?.message || error.message
      );

    }
  }

  return (
    <View style={styles.container}>

      {/* Título da tela */}
      <Text style={styles.titulo}>
        Incluir Categoria
      </Text>

      {/* Barra de status do dispositivo */}
      <StatusBar style="auto" />

      {/* Campo para digitar o nome da categoria */}
      <TextInput
        placeholder="Nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      {/* Botão para salvar a categoria */}
      <TouchableOpacity
        style={styles.button}
        onPress={salvar}
      >
        <Text style={{ color: '#fff' }}>
          Salvar
        </Text>
      </TouchableOpacity>

    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({

  // Container principal
  container:{
    flex:1,
    padding:20
  },

  // Título da tela
  titulo:{
    fontSize:18,
    marginBottom:20
  },

  // Campo de entrada de texto
  input:{
    borderWidth:1,
    borderColor:'#ddd',
    padding:10,
    borderRadius:10
  },

  // Botão de salvar
  button:{
    marginTop:20,
    backgroundColor:'#4CAF50',
    padding:15,
    alignItems:'center',
    borderRadius:10
  }

});