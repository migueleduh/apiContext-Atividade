import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';

interface Props extends TouchableOpacityProps {
  title: string;
}

export function FormButton({ title, ...props }: Props) {
  // TODO: Passo 2 da Atividade - Use o ThemeContext aqui em vez de cores fixas
  return (
    <TouchableOpacity style={styles.button} {...props}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007BFF', // Refatorar: Opcional, pode mudar conforme o tema
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  text: {
    color: '#FFFFFF', // Refatorar: Deve vir do tema ou garantir contraste
    fontWeight: 'bold',
    fontSize: 16,
  },
});
