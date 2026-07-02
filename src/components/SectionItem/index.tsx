import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRightIcon } from '../Icons/ChevronRightIcon';
import { SectionItemProps } from '@/types/sectionProps';
import { styles } from './styles';

export function SectionItem({ title, icon: Icon, onPress, hideDivider }: SectionItemProps) {
  return (
    <>
      <TouchableOpacity style={styles.container} activeOpacity={0.7} onPress={onPress}>
        <View style={styles.leftSide}>
          <Icon width={24} height={24} stroke="#6C48FF" />
          <Text style={styles.title}>{title}</Text>
        </View>
        <ChevronRightIcon width={20} height={20} />
      </TouchableOpacity>
      
      {!hideDivider && <View style={styles.divider} />}
    </>
  );
}