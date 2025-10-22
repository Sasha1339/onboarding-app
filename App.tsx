import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {GreetingComponent} from "./app/components/GreetingComponent/GreetingComponent";
import colors from "./app/styles/colors";
import {useFonts} from "expo-font";
import * as SplashScreen from 'expo-splash-screen';
import {useEffect, useRef, useState} from "react";
import PagerView from "react-native-pager-view";
import {StudyComponent} from "./app/components/StudyComponent/StudyComponent";
import {AIComponent} from "./app/components/AICmponent/AIComponent";
import {ServicesComponent} from "./app/components/ServicesComponent/ServicesComponent";
import {ChatsComponent} from "./app/components/ChatsComponent/ChatsComponent";
import {WarningComponent} from "./app/components/WarningComponent/WarningComponent";
import {font_family, font_sizes} from "./app/styles/fonts";
import {Button} from "./app/components/Button/Button";


export default function App() {
  const [loaded, error] = useFonts({
    'Biform': require('./assets/fonts/Paratype - Biform Regular.otf'),
  });

  const [indexPage, setIndexPage] = useState<number>(0);

  const pageView = useRef<PagerView>(null)

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.areaContent}>
        <PagerView ref={pageView} style={styles.pageView} initialPage={0} onPageSelected={(e) => {}} scrollEnabled={false}>
          <GreetingComponent />
          <StudyComponent />
          <AIComponent />
          <ServicesComponent />
          <ChatsComponent />
          <WarningComponent />
        </PagerView>
        <View style={styles.switcher}>
          <Button disabled={indexPage === 0} title={'< НАЗАД'} onPress={() => {
            if (indexPage > 0) {
              setIndexPage(indexPage - 1);
              pageView.current?.setPage(indexPage - 1);
            }
          }}/>
          <View>
            <Text style={styles.text}>{`${indexPage + 1}/6`}</Text>
          </View>
          <Button disabled={false} title={indexPage < 5 ? 'ВПЕРЕД >' : 'НАЧАТЬ!'} onPress={() => {
            if (indexPage < 5) {
              setIndexPage(indexPage + 1);
              pageView.current?.setPage(indexPage + 1);
            } else {
              //функция выхода
            }
          }}/>
        </View>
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
    height: '90%',
    width: '100%',
  },
  switcher: {
    height: '10%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 10
  },
  text: {
    fontFamily: font_family.Biform,
    fontSize: font_sizes.h3_main,
  },
  button: {
    fontFamily: font_family.Biform,
    fontSize: font_sizes.h1_main,
  }
});
