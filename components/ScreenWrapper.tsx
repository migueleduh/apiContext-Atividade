import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';

interface Props {
  children: React.ReactNode;
}

export function ScreenWrapper({ children }: Props) {
  // TODO: Passo 2 da Atividade - Use o ThemeContext aqui em vez de cores fixas
  return (
    <SafeAreaView style={styles.container}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Refatorar: Deve vir do tema dinamicamente
    padding: 20,
    justifyContent: "center"
  },
});
