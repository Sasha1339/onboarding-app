import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const GreetingComponent: FC = () => {

  return (
    <TemplateComponent src={'greeting'} title={'Добро пожаловать!'} description={'lf'} />
  )

}