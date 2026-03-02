import Text from "./components/text";
import Trash from "./assets/icons/Trash.svg?react";
import Check from "./assets/icons/Check.svg?react";
import Pencil from "./assets/icons/Pencil.svg?react";
import Plus from "./assets/icons/Plus.svg?react";
import Spinner from "./assets/icons/Spinner.svg?react";
import X from "./assets/icons/X.svg?react";
import Icon from "./components/icon";
import Badge from "./components/badge";
import Button from "./components/button";
import ButtonIcon from "./components/buttonIcon";
import InputText from "./components/InputText";

export default function App() {
  return (
    <div className="grid gap-10">
      <div className="flex flex-col gap-1">
        <Text variant="body-sm-bold" className="text-pink-base">
          Sup
        </Text>
        <Text className="text-green-base">Sup</Text>
        <Text variant="body-md-bold">Sup</Text>
        <Text>Take dog out</Text>
      </div>
      <div className="flex gap-1">
        <Icon svg={Trash} className="fill-green-base" />
        <Icon svg={Check} className="fill-green-base" />
        <Icon svg={Pencil} className="fill-green-base" />
        <Icon svg={Plus} className="fill-green-base" />
        <Icon svg={Spinner} className="fill-green-base" animate />
        <Icon svg={X} className="fill-green-base" />
      </div>
      <div>
        <Badge variant="secondary">5</Badge>
        <Badge variant="primary">2 a 5</Badge>
      </div>
      <div>
        <Button icon={Plus}>New Task</Button>
      </div>

      <div className="flex gap-1">
        <ButtonIcon icon={Trash} />
        <ButtonIcon icon={Trash} variant="secondary" />
        <ButtonIcon icon={Trash} variant="tertiary" />
      </div>

      <div>
        <InputText />
      </div>
    </div>
  );
}
