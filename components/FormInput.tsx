import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

export function FormInput(props: TextInputProps) {
  // TODO: Passo 2 da Atividade - Use o ThemeContext aqui em vez de cores fixas
  return (
    <TextInput
      style={styles.input}
      placeholderTextColor="#888888" // Refatorar: Deve vir do tema
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CCCCCC', // Refatorar: Deve vir do tema
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#000000', // Refatorar: Deve vir do tema
    backgroundColor: '#F9F9F9', // Refatorar: Deve vir do tema
  },
});
