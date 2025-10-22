import {TouchableOpacity, View, Text, StyleSheet} from "react-native";
import {FC} from "react";
import {font_family, font_sizes} from "../../styles/fonts";
import colors from "../../styles/colors";

type Props = {
  title: string;
  disabled: boolean;
  onPress: () => void;
}

export const Button: FC<Props> = ({title, disabled, onPress, ...props}) => {

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <View style={[styles.container, disabled && styles.buttonDisabled]}>
        <Text style={styles.text}>{title}</Text>
      </View>
    </TouchableOpacity>
  )

}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background_button,
    padding: 10,
    borderRadius: 10
  },
  buttonDisabled: {
    backgroundColor: colors.background_button_disabled,
  },
  text: {
    fontSize: font_sizes.h3_main,
    fontFamily: font_family.Biform,
    textAlign: 'center',
    color: colors.white
  }
})