import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {GreetingComponent} from "./app/components/GreetingComponent/GreetingComponent";
import colors from "./app/styles/colors";
import {useFonts} from "expo-font";
import * as SplashScreen from 'expo-splash-screen';
import {useEffect} from "react";
import PagerView from "react-native-pager-view";
import {StudyComponent} from "./app/components/StudyComponent/StudyComponent";


export default function App() {
  const [loaded, error] = useFonts({
    'Biform': require('./assets/fonts/Paratype - Biform Regular.otf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.areaContent}>
        <PagerView style={styles.pageView} offscreenPageLimit={1}>
          <GreetingComponent />
          <StudyComponent />
        </PagerView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  areaContent: {
    flex: 1,
    backgroundColor: colors.background_main,
    overflow: 'hidden',
  },
  pageView: {
    flex: 1
  }
});
