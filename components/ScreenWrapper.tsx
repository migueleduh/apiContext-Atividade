import { View, StyleSheet} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { Colors } from './colors';

interface Props {
  children: React.ReactNode;
}

export function ScreenWrapper({ children }: Props) {
  // TODO: Passo 2 da Atividade - Use o ThemeContext aqui em vez de cores fixas
  const {theme } = useTheme();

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
