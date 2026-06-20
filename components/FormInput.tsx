import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Colors } from './colors';


export function FormInput(props: TextInputProps) {

  const { theme } = useTheme();
  const currentColors = Colors[theme];

  return (
    <TextInput
      style={[styles.input, { borderColor: currentColors.text, backgroundColor: currentColors.background, color: currentColors.text }]}
      placeholderTextColor={currentColors.text} // Refatorar: Deve vir do tema
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderWidth: 1,

    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
});
