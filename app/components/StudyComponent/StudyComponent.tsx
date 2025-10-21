import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const StudyComponent: FC = () => {

  return (
    <TemplateComponent src={'study'} title={'Вся учеба в приложении!'} description={'Теперь расписание, успеваемость, посещаемость - все, что нужно для учебы, под рукой.'} />
  )

}