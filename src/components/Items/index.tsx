import { ItemsProps } from '@/types/itemProps';
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { Status } from '@/components/Status';



export function Items({ data, onPress }: ItemsProps) {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress} 
      activeOpacity={0.7}
    >
      <View style={styles.topRow}>
        <Text style={styles.title} numberOfLines={2}>{data.title}</Text>
        <Status type={data.status} />
      </View>
      
      <View style={styles.bottomRow}>
        <Text style={styles.client}>{data.client}</Text>
        <Text style={styles.price}>
          <Text style={styles.currency}>R$ </Text>
          {data.formattedPrice}
        </Text>
      </View>
    </TouchableOpacity>
  );
}