import React, { useState, useContext } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { ScreenWrapper } from './components/ScreenWrapper';
import { FormInput } from './components/FormInput';
import { FormButton } from './components/FormButton';
import { ThemeProvider, ThemeContext } from './contexts/ThemeContext';

 function AppContent() {
  // ATENÇÃO: Esse Switch atualmente só muda um estado local e não afeta nada!
  // TODO: Passo 3 da Atividade - Envolver este conteúdo com o ThemeProvider que você vai criar
  // e conectar o valor do Switch com o contexto (useTheme).
  const { theme, changeTheme } = useContext(ThemeContext);

  const isDark = "light";

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Meu App</Text>
        <Switch
          value={theme === "dark"}
          onValueChange={changeTheme}
        />
      </View>

      <Text style={styles.subtitle}>Faça seu Login</Text>

      <FormInput placeholder="E-mail" keyboardType="email-address" />
      <FormInput placeholder="Senha" secureTextEntry />

      <FormButton title="Entrar" onPress={() => alert('Login clicado')} />
    </ScreenWrapper>
  );
}

export default function App(){
  return <ThemeProvider>
            <AppContent></AppContent>
        </ThemeProvider>
}



const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000', // Refatorar: Deve reagir ao tema (quando for criado o ThemeContext)
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
    color: '#333333', // Refatorar: Deve reagir ao tema
  }
});
