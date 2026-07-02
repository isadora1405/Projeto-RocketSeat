import React from 'react';
import { View, TextInput, TextInputProps, StyleProp, ViewStyle, Text } from 'react-native';
import { styles } from './styles';
import { SvgProps } from 'react-native-svg';

export interface InputProps extends TextInputProps {
  icon?: React.ComponentType<SvgProps>;
  containerStyle?: StyleProp<ViewStyle>;
  prefix?: string;
}

export function Input({ icon: Icon, containerStyle, prefix, multiline, ...rest }: InputProps) {
  return (
    <View style={[
      styles.container,
      multiline && styles.containerMultiline,
      containerStyle
    ]}>
      {Icon && <Icon width={24} height={24} stroke="#4A4A4A" />}
      
      {prefix && <Text style={styles.prefix}>{prefix}</Text>}

      <TextInput 
        style={[
          styles.input,
          multiline ? styles.inputMultiline : styles.inputSingleLine,
        ]} 
        placeholderTextColor="#676767" 
        multiline={multiline}
        {...rest} 
      />
    </View>
  );
}