import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const ServicesComponent: FC = () => {

  return (
    <TemplateComponent src={'services'} title={'Оставьте все заботы нам'} description={'В нашем приложении у вас есть возможность оставить заяку на любую услугу, делающую жизнь в кампусе еще комфортнее! '} />
  )

}