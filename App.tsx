import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {GreetingComponent} from "./app/components/GreetingComponent/GreetingComponent";

export default function App() {
  return (
      <SafeAreaView style={styles.areaContent}>
        <StatusBar />
        <GreetingComponent />
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  areaContent: {
    flex: 1,
    backgroundColor: '#ff0000',
  }
});
