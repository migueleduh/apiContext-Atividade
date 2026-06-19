import { View, StyleSheet, SafeAreaView } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { Colors } from './colors';

interface Props {
  children: React.ReactNode;
}

export function ScreenWrapper({ children }: Props) {
  // TODO: Passo 2 da Atividade - Use o ThemeContext aqui em vez de cores fixas
  const {theme } = useContext(ThemeContext);

  const currentColors = Colors[theme];

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: currentColors.background},]}  >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    padding: 20,
    justifyContent: "center",
  },
});
