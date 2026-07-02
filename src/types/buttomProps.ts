import { StyleProp, TouchableOpacityProps, ViewStyle } from "react-native";
import { SvgProps } from "react-native-svg";

export interface ButtonProps extends TouchableOpacityProps {
  title?: string;
  icon?: React.ComponentType<SvgProps>; 
  variant?: 'primary' | 'iconOnly' | 'outline';
  style?: StyleProp<ViewStyle>;
}