import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View  } from 'react-native';
import { SafeAreaView } from 'react-native';
import WelcomeScreen from './Screen/WelcomeScreen';
export default function App() {
  return (
    <View style={styles.container}>
      <WelcomeScreen></WelcomeScreen>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   backgroundColor:'#fff4f0',
    alignItems: 'center',
    justifyContent: 'center', 
    
  }, 
 
});
 