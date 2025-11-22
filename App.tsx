import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { styles } from './styles';
import Otsikko from './otsikko';
import Tulokset from './tulokset';
import TehtavienSyotto from './tehtavienSyotto';

export default function App() {
  return (
    <View style={styles.container}>
      <Otsikko />
      <TehtavienSyotto />
      <Tulokset />
      <StatusBar style="auto" />
    </View>
  );
}


