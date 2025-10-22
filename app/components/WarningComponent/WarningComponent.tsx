import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const WarningComponent: FC = () => {

  return (
    <TemplateComponent src={'warning'} title={'Важно!'} description={'Для полноценного использования приложения просим заполнить все необходимые данные в вашем профиле. \n Приятного пользования приложением "Неймарк"!'} />
  )

}