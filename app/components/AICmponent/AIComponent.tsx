import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const AIComponent: FC = () => {

  return (
    <TemplateComponent src={'ai'} title={'Личный AI'} description={'Используй способности искусственного интеллекта на максимум! \nНаходи нужную информацию, генерируй контент, вдохновляйся новыми идеями!'} />
  )

}