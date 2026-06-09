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
  Alert,
  Image
} from 'react-native';

// Configuração da API
import api from '../../api/api';

// Componente da tela de edição de produto
export default function ProdutoScreenEditar() {

  // Hook de navegação
  const navigation = useNavigation();

  // Hook para receber parâmetros da tela anterior
  const route = useRoute();

  // Obtém o produto enviado pela navegação
  const { produto } = route.params;

  // Estado que armazena o nome do produto
  const [nomeProduto, setNomeProduto] = useState(
    produto.Nome || produto.nome
  );

  // Estado que armazena o valor do produto
  const [valorProduto, setValorProduto] = useState(
    String(produto.Valor || produto.valor)
  );

  // Função responsável por salvar as alterações
  async function salvar() {

    // Valida o nome do produto
    if (!nomeProduto.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o nome'
      );
      return;
    }

    // Valida o valor do produto
    if (!valorProduto || Number(valorProduto) <= 0) {
      Alert.alert(
        'Atenção',
        'Informe um valor válido'
      );
      return;
    }

    try {

      // Envia os dados atualizados para a API
      await api.put(
        `/produtos/${produto.Id || produto.id}`,
        {
          nome: nomeProduto,
          valor: Number(valorProduto)
        }
      );

      // Exibe mensagem de sucesso
      Alert.alert(
        'Sucesso',
        'Produto atualizado'
      );

      // Retorna para a tela anterior
      navigation.goBack();

    } catch (error) {

      // Exibe mensagem de erro
      Alert.alert(
        'Erro',
        error.response?.data?.message ||
        error.message
      );

    }
  }

  return (
    <View style={styles.container}>

      {/* Barra de status do dispositivo */}
      <StatusBar style="auto" />

      {/* Título da tela */}
      <Text style={styles.titulo}>
        Editar Produto
      </Text>

      {/* Campo para edição do nome do produto */}
      <TextInput
        style={styles.input}
        value={nomeProduto}
        onChangeText={setNomeProduto}
        placeholder="Nome"
      />

      {/* Campo para edição do valor do produto */}
      <TextInput
        style={styles.input}
        value={valorProduto}
        onChangeText={setValorProduto}
        placeholder="Valor"
        keyboardType="numeric"
      />

      {/* Botão para salvar as alterações */}
      <TouchableOpacity
        style={styles.button}
        onPress={salvar}
      >
        <Text style={{ color: '#fff' }}>
          Salvar Alterações
        </Text>
      </TouchableOpacity>

    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({

  // Container principal
  container: {
    flex: 1,
    padding: 20
  },

  // Título da tela
  titulo: {
    fontSize: 20,
    marginBottom: 20
  },

  // Campo de entrada de dados
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },

  // Botão de salvar alterações
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  }

});