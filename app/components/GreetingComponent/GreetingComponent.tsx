import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const GreetingComponent: FC = () => {

  return (
    <TemplateComponent src={'greeting'} title={'Добро пожаловать!'} description={'Рады видеть тебя в нашем приложении! \nМы реализовали много сервисов и фишек в приложении для того, чтобы сделать твое пребывание в кампусе Неймарк комфортным!'} />
  )

}