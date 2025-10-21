import {FC, useMemo} from "react";
import {Image, StyleSheet, Text, View} from "react-native";
import {images} from "../../../assets/images";
import {font_family, font_sizes} from "../../styles/fonts";

type Props = {
  src: keyof typeof images;
  title: string;
  description: string;
}

export const TemplateComponent: FC<Props> = ({src, title, description, ...props}) => {

  return (
    <View style={styles.container}>
      <View style={styles.imageContent}>
        <Image source={images[src]} style={styles.image} resizeMode="contain"></Image>
      </View>
      <View style={styles.descriptionContent}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.paragraph}>{description}</Text>
      </View>
    </View>
  )

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContent: {
    flex: 7,
    justifyContent: "center",
    alignItems: "center",
    padding: 10
  },
  image: {
    height: '100%',
    width: '100%',
  },
  descriptionContent: {
    flex: 3,
    gap: 20,
    padding: 10
  },
  title: {
    fontFamily: font_family.Biform,
    fontSize: font_sizes.h1_main,
    textAlign: 'center'
  },
  paragraph: {
    fontFamily: font_family.Biform,
    fontSize: font_sizes.p1_main,
    textAlign: 'center'
  }
})