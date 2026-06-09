// Importa a barra de status do Expo
import { StatusBar } from 'expo-status-bar';

// Hook de navegação
import { useNavigation } from '@react-navigation/native';

// Hooks de estado e ciclo de vida
import { useState, useEffect } from 'react';

// Componentes de interface do React Native
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

// Componente de seleção (dropdown)
import { Picker } from '@react-native-picker/picker';

// Configuração da API
import api from '../../api/api';

// Componente da tela de inclusão de produto
export default function ProdutoScreenIncluir() {

  // Hook de navegação
  const navigation = useNavigation();

  // Estados do formulário
  const [nomeProduto, setNomeProduto] = useState('');
  const [valorProduto, setValorProduto] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);

  // Executa quando a tela é carregada
  useEffect(() => {

    carregarCategorias();

  }, []);

  // Função responsável por buscar as categorias cadastradas
  async function carregarCategorias() {

    try {

      // Busca as categorias na API
      const response = await api.get('/categoria');

      // Atualiza o estado com as categorias retornadas
      setCategorias(response.data.result);

    } catch (error) {

      // Exibe mensagem de erro
      Alert.alert(
        'Erro',
        error.response?.data?.message || error.message
      );

    }

  }

  // Função responsável por salvar o produto
  async function salvar() {

    // Valida o nome do produto
    if (!nomeProduto || nomeProduto.trim().length < 3) {
      Alert.alert(
        'Atenção',
        'Informe o nome do produto'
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

    // Valida a categoria selecionada
    if (!categoriaId) {
      Alert.alert(
        'Atenção',
        'Selecione uma categoria'
      );
      return;
    }

    try {

      // Envia os dados para a API
      await api.post('/produtos', {
        nome: nomeProduto,
        valor: Number(valorProduto),
        idCategoria: categoriaId
      });

      // Exibe mensagem de sucesso
      Alert.alert(
        'Sucesso',
        'Produto cadastrado'
      );

      // Retorna para a tela anterior
      navigation.goBack();

    } catch (error) {

      // Exibe erro no console
      console.log(error.response?.data);

      // Exibe mensagem de erro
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
        Incluir Produto
      </Text>

      {/* Barra de status do dispositivo */}
      <StatusBar style="auto" />

      {/* Campo para digitar o nome do produto */}
      <TextInput
        placeholder="Nome"
        value={nomeProduto}
        onChangeText={setNomeProduto}
        style={styles.input}
      />

      {/* Campo para digitar o valor do produto */}
      <TextInput
        placeholder="Valor"
        value={valorProduto}
        onChangeText={setValorProduto}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* Lista de seleção de categorias */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={categoriaId}
          onValueChange={(value) =>
            setCategoriaId(value)
          }
        >

          {/* Opção padrão */}
          <Picker.Item
            label="Selecione uma categoria"
            value={null}
          />

          {/* Categorias carregadas da API */}
          {categorias.map((cat, index) => (
            <Picker.Item
              key={String(cat.Id || cat.id || index)}
              label={cat.Nome || cat.nome}
              value={cat.Id || cat.id}
            />
          ))}

        </Picker>
      </View>

      {/* Botão para salvar o produto */}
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
  container: {
    flex: 1,
    padding: 20
  },

  // Título da tela
  titulo: {
    fontSize: 18,
    marginBottom: 20
  },

  // Campos de entrada
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },

  // Container do Picker
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 15
  },

  // Botão de salvar
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    alignItems: 'center',
    borderRadius: 10
  }

});