import { SvgProps } from "react-native-svg";

export interface SectionItemProps {
  title: string;
  icon: React.ComponentType<SvgProps>;
  onPress: () => void;
  hideDivider?: boolean;
}