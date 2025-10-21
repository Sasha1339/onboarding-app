import {FC, useMemo} from "react";
import {Image, StyleSheet, Text, View} from "react-native";
import {images} from "../../../assets/images";

type Props = {
  src: keyof typeof images;
  title: string;
  description: string;
}

export const TemplateComponent: FC<Props> = ({src, title, description, ...props}) => {

  return (
    <View style={styles.container}>
      <View style={styles.imageContent}>
        <Image source={images[src]} style={styles.image}></Image>
      </View>
      <View style={styles.descriptionContent}>
        <Text>{title}</Text>
        <Text>{description}</Text>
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
    backgroundColor: "white",
  },
  image: {
    objectFit: 'cover',
    height: '100%',
  },
  descriptionContent: {
    flex: 3,
  }
})