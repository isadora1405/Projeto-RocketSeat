import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { StatusProps } from '@/types/statusType';


const statusConfig = {
  Aprovado: { bg: '#BFF7BE', text: '#30752F', dot: '#4BB84A' },
  Rascunho: { bg: '#E6E5E5', text: '#676767', dot: '#A1A2A1' },
  Enviado: { bg: '#CEEFFF', text: '#1D7096', dot: '#2AA1E9' },
  Recusado: { bg: '#FFD6D6', text: '#9E4949', dot: '#DB4D4D' },
};

export function Status({ type }: StatusProps) {
  const config = statusConfig[type] || statusConfig.Rascunho;

  return (
    <View style={[styles.container, { backgroundColor: config.bg }]}>
      <View style={[styles.dot, { backgroundColor: config.dot }]} />
      <Text style={[styles.text, { color: config.text }]}>{type}</Text>
    </View>
  );
}