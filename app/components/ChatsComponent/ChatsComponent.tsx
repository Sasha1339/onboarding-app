import {FC} from "react";
import {View} from "react-native";
import {TemplateComponent} from "../TemplateComponent/TemplateComponent";


export const ChatsComponent: FC = () => {

  return (
    <TemplateComponent src={'chats'} title={'На связи ваш Неймарк!'} description={'Делись впечатлениями, обсуждай учебные вопросы и переписывайся с преподавателями прямо в приложении! \nВ нашем приложении вы найдете влюбые чаты!'} />
  )

}