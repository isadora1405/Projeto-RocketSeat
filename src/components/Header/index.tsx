import React from 'react';
import { View, Text } from 'react-native';
import { HeaderProps } from '@/types/headerProps';
import { styles } from './styles';
import { Button } from '@/components/Button';
import { PlusIcon } from '@/components/Icons/PlusIcon'; 

export function Header({ title, subtitle, onNewPress }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        
        {subtitle ? (
          <Text style={styles.subtitle}>{subtitle}</Text>
        ) : null}
      </View>
      
      <Button title="Novo" icon={PlusIcon} onPress={onNewPress} />
    </View>
  );
}