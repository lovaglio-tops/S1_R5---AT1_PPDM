// Importa a barra de status do Expo
import { StatusBar } from 'expo-status-bar';

// Hooks de navegação
import { useNavigation, useRoute } from '@react-navigation/native';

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

// Configuração da API
import api from '../../api/api';

// Componente da tela de edição de categoria
export default function CategoriaScreenEditar() {

  // Obtém os parâmetros enviados pela tela anterior
  const route = useRoute();

  // Hook de navegação
  const navigation = useNavigation();

  // Estado que armazena o nome da categoria
  // Inicializa com o valor recebido pela navegação
  const [nomeCategoria, setNomeCategoria] =
    useState(route.params.Nome);

  // Estado que armazena o ID da categoria
  // Não será alterado durante a edição
  const [idCategoria] =
    useState(route.params.Id);

  // Função responsável por salvar as alterações
  async function salvar() {

    try {

      // Envia os dados atualizados para a API
      await api.put(`/categoria/${idCategoria}`, {
        nome: nomeCategoria
      });

      // Exibe mensagem de sucesso
      Alert.alert(
        'Sucesso',
        'Categoria atualizada'
      );

      // Retorna para a tela anterior
      navigation.goBack();

    } catch (error) {

      // Exibe mensagem de erro caso a atualização falhe
      Alert.alert(
        'Erro',
        error.response?.data?.message || error.message
      );

    }
  }

  return (
    <View style={styles.container}>

      {/* Barra de status do dispositivo */}
      <StatusBar style="auto" />

      {/* Título da tela */}
      <Text style={styles.titulo}>
        Editar Categoria
      </Text>

      {/* Campo para edição do nome da categoria */}
      <TextInput
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      {/* Botão para salvar as alterações */}
      <TouchableOpacity
        style={styles.button}
        onPress={salvar}
      >
        <Text style={{ color:'#fff' }}>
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

  // Campo de texto
  input:{
    borderWidth:1,
    borderColor:'#ddd',
    padding:10,
    borderRadius:10
  },

  // Botão de salvar
  button:{
    backgroundColor:'#4CAF50',
    padding:15,
    marginTop:20,
    alignItems:'center',
    borderRadius:10
  }

});