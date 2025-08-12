import React from 'react';
import { View, Text, Button, StyleSheet, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const LogoScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mural de Recados</Text>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.buttonContainer}>
        <Button
          title="Entrar"
          onPress={() => navigation.navigate('NoteFormScreen')}
          color="#5d4037"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#424242',
    marginBottom: 20,
    textAlign: 'center',
  },
  logo: {
    width: width * 0.7,
    height: width * 0.7,
    marginBottom: 40,
  },
  buttonContainer: {
    width: '60%',
    borderRadius: 5,
    overflow: 'hidden',
  },
});

export default LogoScreen;