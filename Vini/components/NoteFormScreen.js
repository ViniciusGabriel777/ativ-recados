import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Dimensions, TouchableOpacity, ActivityIndicator } from 'react-native';

const apiUrl = 'https://api-mural.onrender.com/recados';

const NoteFormScreen = ({ navigation }) => {
  const [autor, setAutor] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!autor.trim() || !mensagem.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ autor, mensagem }),
      });

      if (!response.ok) {
        throw new Error(`Erro ao postar recado! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Recado postado com sucesso:', data);

      Alert.alert('Sucesso', 'Recado postado com sucesso!', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
      setAutor('');
      setMensagem('');
    } catch (error) {
      console.error('Falha ao postar o recado:', error);
      Alert.alert('Erro', 'Houve um erro ao postar o recado. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Autor:</Text>
        <TextInput
          style={styles.input}
          placeholder="Seu nome"
          value={autor}
          onChangeText={setAutor}
          placeholderTextColor="#999"
        />
      </View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Mensagem:</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Escreva sua mensagem aqui..."
          value={mensagem}
          onChangeText={setMensagem}
          multiline
          placeholderTextColor="#999"
        />
      </View>
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Postar Recado</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fefae0',
  },
  formGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#424242',
    marginBottom: 5,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 150,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingTop: 15,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#333',
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 30,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#5d4037',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    backgroundColor: '#a3a3a3',
  },
});

export default NoteFormScreen;