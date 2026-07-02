import { ButtonProps } from '@/types/buttomProps';
import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { styles } from './styles';



export function Button({ title, icon: Icon, variant = 'primary', style, ...rest }: ButtonProps) {
  
  if (variant === 'iconOnly') {
    return (
      <TouchableOpacity style={[styles.iconButton, style]} {...rest}>
        {Icon && <Icon width={22} height={22} fill="#6A46EB" stroke="#6A46EB" />}
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity style={[styles.outlineButton, style]} {...rest}>
        {Icon && <Icon width={20} height={20} fill="none" stroke="#6A46EB" />}
        {title && <Text style={styles.outlineTitle}>{title}</Text>}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={[styles.primaryButton, style]} {...rest}>
      {Icon && <Icon width={20} height={20} fill="#6A46EB" stroke="#FAFAFA" />}
      {title && <Text style={styles.title}>{title}</Text>}
    </TouchableOpacity>
  );
}