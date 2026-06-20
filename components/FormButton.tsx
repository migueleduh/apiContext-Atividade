import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Colors } from './colors';

interface Props extends TouchableOpacityProps {
  title: string;
}

export function FormButton({ title, ...props }: Props) {
  // TODO: Passo 2 da Atividade - Use o ThemeContext aqui em vez de cores fixas

  const {theme} = useTheme();

  const currentColors = Colors[theme];

  return (
    <TouchableOpacity style={[styles.button, {backgroundColor:currentColors.button}]} {...props}>
      <Text style={[styles.text, {color:currentColors.text}]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  text: {
  
    fontWeight: 'bold',
    fontSize: 16,
  },
});
