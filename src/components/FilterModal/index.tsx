import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Status } from '@/components/Status';
import { CloseIcon } from '@/components/Icons/CloseIcon';
import { CheckIcon } from '@/components/Icons/CheckIcon';
import { StatusType } from '@/types/statusType';
import { SortType } from '@/types/sortType';
import { FilterModalProps } from '@/types/filterModalProps';
import { styles } from './styles';
import { Button } from '@/components/Button';


const availableStatuses: StatusType[] = ['Rascunho', 'Enviado', 'Aprovado', 'Recusado'];
const availableSorts: SortType[] = ['Mais recente', 'Mais antigo', 'Maior valor', 'Menor valor'];

export function FilterModal({ visible, onClose, selectedStatuses, selectedSort, onApplyFilters }: FilterModalProps) {
  
  const [localStatuses, setLocalStatuses] = useState<StatusType[]>([]);
  const [localSort, setLocalSort] = useState<SortType>('Mais recente');

  useEffect(() => {
    if (visible) {
      setLocalStatuses(selectedStatuses);
      setLocalSort(selectedSort);
    }
  }, [visible, selectedStatuses, selectedSort]);

  function handleToggleStatus(status: StatusType) {
    if (localStatuses.includes(status)) {
      setLocalStatuses(prev => prev.filter(item => item !== status));
    } else {
      setLocalStatuses(prev => [...prev, status]);
    }
  }

  function handleClear() {
    setLocalStatuses([]);
    setLocalSort('Mais recente'); 
  }

  function handleApply() {
    onApplyFilters(localStatuses, localSort);
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.container}>
              <View style={styles.header}>
                <Text style={styles.title}>Filtrar e ordenar</Text>
                <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <CloseIcon width={24} height={24} stroke="#757575" />
                </TouchableOpacity>
              </View>

              <View style={styles.divider} />

              <View style={styles.contentContainer}>
                <View>
                  <Text style={styles.sectionTitle}>Status</Text>
                  <View style={styles.sectionList}>
                    {availableStatuses.map((status) => {
                      const isChecked = localStatuses.includes(status);
                      return (
                        <TouchableOpacity 
                          key={status} 
                          style={styles.optionRow} 
                          activeOpacity={0.7} 
                          onPress={() => handleToggleStatus(status)}
                        >
                          <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
                            {isChecked && <CheckIcon width={14} height={14} stroke="#FFF" />}
                          </View>
                          <Status type={status} />
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                <View>
                  <Text style={styles.sectionTitle}>Ordenação</Text>
                  <View style={styles.sectionList}>
                    {availableSorts.map((sort) => {
                      const isSelected = localSort === sort;
                      return (
                        <TouchableOpacity 
                          key={sort} 
                          style={styles.optionRow} 
                          activeOpacity={0.7} 
                          onPress={() => setLocalSort(sort)}
                        >
                          <View style={[styles.radio, isSelected && styles.radioSelected]} />
                          <Text style={styles.radioText}>{sort}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

              </View>

              <View style={styles.divider} />

              <View style={styles.footer}>
                <View style={styles.buttonContainer}>
                  <Button 
                    title="Resetar filtros" 
                    variant="outline" 
                    onPress={handleClear} 
                  />
                </View>
                <View style={styles.buttonContainer}>
                  <Button 
                    title="Aplicar" 
                    icon={CheckIcon} 
                    variant="primary" 
                    onPress={handleApply} 
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}