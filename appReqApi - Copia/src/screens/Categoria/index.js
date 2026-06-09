// Importa a barra de status do Expo
import { StatusBar } from 'expo-status-bar';

// Hooks para gerenciamento de estado e atualização da tela
import { useState, useCallback } from 'react';

// Componentes de interface do React Native
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';

// Hooks de navegação
import { useNavigation, useFocusEffect } from '@react-navigation/native';

// Configuração da API
import api from '../../api/api';

// Componente da tela de listagem de categorias
export default function CategoriaScreen() {

  // Hook de navegação
  const navigation = useNavigation();

  // Estado que armazena a lista de categorias
  const [categorias, setCategorias] = useState([]);

  // Executa sempre que a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // Função responsável por carregar as categorias da API
  async function loadData() {
    try {

      // Busca as categorias cadastradas
      const response = await api.get('/categoria');

      // Atualiza o estado com os dados retornados
      setCategorias(response.data.result);

    } catch (error) {

      // Exibe mensagem de erro caso ocorra falha
      Alert.alert('Erro', error.message);

    }
  }

  // Função responsável por excluir uma categoria
  async function deletarCategoria(id) {

    // Exibe confirmação antes de excluir
    Alert.alert(
      'Confirmação',
      'Deseja excluir a categoria?',
      [
        {
          text: 'Cancelar'
        },
        {
          text: 'Excluir',
          onPress: async () => {

            try {

              // Chama a API para excluir a categoria
              await api.delete(`/categoria/${id}`);

              // Atualiza a lista após a exclusão
              await loadData();

            } catch (error) {

              // Exibe mensagem de erro
              Alert.alert(
                'Erro',
                error.response?.data?.message || error.message
              );

            }
          }
        }
      ]
    );
  }

  return (
    <View style={styles.container}>

      {/* Barra de status do dispositivo */}
      <StatusBar style="auto" />

      {/* Cabeçalho da tela */}
      <View style={styles.header}>

        {/* Título da tela */}
        <Text style={styles.titleScreen}>
          Gestão de Categorias
        </Text>

        {/* Botão para incluir nova categoria */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            navigation.navigate('CategoriaScreenIncluir')
          }
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>

      </View>

      {/* Lista de categorias */}
      <FlatList
        data={categorias}

        // Define a chave única de cada item
        keyExtractor={(item) => String(item.Id)}

        renderItem={({ item }) => (

          <View style={styles.card}>

            {/* Exibe o ID da categoria */}
            <Text>ID: {item.Id}</Text>

            {/* Exibe o nome da categoria */}
            <Text>
              Categoria: {item.Nome}
            </Text>

            {/* Área dos botões de ação */}
            <View style={styles.actions}>

              {/* Botão de editar categoria */}
              <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                  navigation.navigate(
                    'CategoriaScreenEditar',
                    item
                  )
                }
              >
                <Text>Editar</Text>
              </TouchableOpacity>

              {/* Botão de excluir categoria */}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() =>
                  deletarCategoria(item.Id)
                }
              >
                <Text>Excluir</Text>
              </TouchableOpacity>

            </View>

          </View>

        )}
      />

    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({

  // Container principal
  container: {
    flex: 1,
    padding: 10
  },

  // Cabeçalho da tela
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  // Título da tela
  titleScreen: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  // Botão de adicionar categoria
  addButton: {
    backgroundColor: '#4CAF50',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20
  },

  // Texto do botão adicionar
  addButtonText: {
    color: '#fff',
    fontSize: 20
  },

  // Card que exibe os dados da categoria
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    borderRadius: 10
  },

  // Container dos botões de ação
  actions: {
    flexDirection: 'row',
    marginTop: 10
  },

  // Botão editar
  editButton: {
    backgroundColor: '#E3F2FD',
    padding: 10,
    marginRight: 10,
    borderRadius: 5
  },

  // Botão excluir
  deleteButton: {
    backgroundColor: '#FFEBEE',
    padding: 10,
    borderRadius: 5
  }

});