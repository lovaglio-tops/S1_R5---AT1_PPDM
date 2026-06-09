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
  Alert,
  Image
} from 'react-native';

// Hooks de navegação
import { useNavigation, useFocusEffect } from '@react-navigation/native';

// Configuração da API
import api from '../../api/api';

// Componente da tela de listagem de produtos
export default function ProdutoScreen() {

  // Hook de navegação
  const navigation = useNavigation();

  // Estado que armazena a lista de produtos
  const [produtos, setProdutos] = useState([]);

  // Executa sempre que a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // Função responsável por carregar os produtos da API
  async function loadData() {

    try {

      // Busca os produtos cadastrados
      const response = await api.get('/produtos');

      // Exibe os dados recebidos no console
      console.log(response.data.result);

      // Atualiza o estado com os produtos retornados
      setProdutos(response.data.result);

    } catch (error) {

      // Exibe erro no console
      console.log(error);

    }
  }

  // Função responsável por excluir um produto
  async function deletarProduto(id) {

    // Exibe confirmação antes da exclusão
    Alert.alert(
      'Confirmação',
      'Deseja excluir o produto?',
      [
        {
          text: 'Cancelar'
        },
        {
          text: 'Excluir',
          onPress: async () => {

            try {

              // Chama a API para excluir o produto
              await api.delete(`/produtos/${id}`);

              // Atualiza a lista após excluir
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
          Gestão de Produtos
        </Text>

        {/* Botão para incluir um novo produto */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            navigation.navigate('ProdutoScreenIncluir')
          }
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>

      </View>

      {/* Lista de produtos */}
      <FlatList
        data={produtos}

        // Define uma chave única para cada item
        keyExtractor={(item, index) =>
          String(item.Id || item.id || index)
        }

        renderItem={({ item }) => (

          <View style={styles.card}>

            {/* Exibe a imagem do produto */}
            {item.caminhoImagem && (

              <Image
                source={{
                  uri:
                    `${api}/uploads/imagens/${item.caminhoImagem}`
                }}
                style={styles.imageProduto}
              />

            )}

            {/* Exibe o ID do produto */}
            <Text>
              ID: {item.Id || item.id}
            </Text>

            {/* Exibe o nome do produto */}
            <Text>
              Produto: {item.Nome || item.nome}
            </Text>

            {/* Exibe o valor do produto */}
            <Text>
              Valor: R$ {item.Valor || item.valor}
            </Text>

            {/* Exibe a categoria do produto */}
            <Text>
              Categoria: {item.Categoria || item.categoria || '-'}
            </Text>

            {/* Botão para editar o produto */}
            <TouchableOpacity
              style={styles.editButton}
              onPress={() =>
                navigation.navigate(
                  'ProdutoScreenEditar',
                  {
                    produto: item
                  }
                )
              }
            >
              <Text>Editar</Text>
            </TouchableOpacity>

            {/* Botão para excluir o produto */}
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() =>
                deletarProduto(item.Id || item.id)
              }
            >
              <Text>Excluir</Text>
            </TouchableOpacity>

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

  // Botão de adicionar produto
  addButton: {
    backgroundColor: '#4CAF50',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20
  },

  // Texto do botão de adicionar
  addButtonText: {
    color: '#fff',
    fontSize: 20
  },

  // Card que exibe os dados do produto
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    borderRadius: 10
  },

  // Botão de excluir
  deleteButton: {
    marginTop: 10,
    backgroundColor: '#FFEBEE',
    padding: 10,
    borderRadius: 5
  },

  // Botão de editar
  editButton: {
    marginTop: 10,
    backgroundColor: '#79b5fb',
    padding: 10,
    borderRadius: 5
  },

  // Imagem do produto
  imageProduto: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 10,
    alignSelf: 'center'
  }

});