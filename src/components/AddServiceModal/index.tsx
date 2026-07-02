import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Keyboard } from 'react-native';
import { styles } from './styles';

import { Input } from '@/components/Input';
import { Button } from '@/components/Button';

import { CloseIcon } from '@/components/Icons/CloseIcon';
import { TrashIcon } from '@/components/Icons/TrashIcon';
import { MinusIcon } from '@/components/Icons/MinusIcon';
import { PlusIcon } from '@/components/Icons/PlusIcon';
import { CheckIcon } from '../Icons/CheckIcon';
import { ServiceType } from '@/types/serviceType';

interface AddServiceModalProps {
  visible: boolean;
  onClose: () => void;
  serviceToEdit?: ServiceType | null; 
  onDelete: (id: string) => void;
  onSave: (service: ServiceType) => void;
}

export function AddServiceModal({ visible, onClose, onSave, serviceToEdit, onDelete, }: AddServiceModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [keyboardPadding, setKeyboardPadding] = useState(0);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, (e) => {
      setKeyboardPadding(e.endCoordinates.height);
    });
    
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setKeyboardPadding(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (serviceToEdit) {
      setName(serviceToEdit.title);
      setDescription(serviceToEdit.description);
      
      const formattedPrice = serviceToEdit.price
        .toFixed(2)
        .replace('.', ',')
        .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
        
      setPrice(formattedPrice);
      setQuantity(serviceToEdit.quantity);
    } else {
      setName('');
      setDescription('');
      setPrice('');
      setQuantity(1);
    }
  }, [serviceToEdit, visible]);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const handlePriceChange = (text: string) => {
    const numericText = text.replace(/\D/g, '');
    
    if (!numericText) {
      setPrice('');
      return;
    }

    const floatValue = (parseInt(numericText, 10) / 100).toFixed(2);
    const formattedText = floatValue
      .replace('.', ',')
      .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');

    setPrice(formattedText);
  };

  const handleSave = () => {
    const rawPrice = price.replace(/\./g, '').replace(',', '.');
    const finalPrice = parseFloat(rawPrice) || 0;

    const newService = {
      id: serviceToEdit ? serviceToEdit.id : Math.floor(Math.random() * 1000000).toString(),
      title: name,
      description: description,
      price: finalPrice,
      quantity: quantity,
    };
    
    onSave(newService);
    handleClose();
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setPrice('');
    setQuantity(1);
    onClose();
  };

  const handleDelete = () => {
    if (serviceToEdit) {
      onDelete(serviceToEdit.id);
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: keyboardPadding }}>
        <View style={styles.overlay}>
          <View style={styles.modalContainer}>
            
            <View style={styles.header}>
              <Text style={styles.title}>Serviço</Text>
              <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                <CloseIcon width={24} height={24} stroke="#4A4A4A" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalDivider} />
            <ScrollView 
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled" 
            >
              <View style={styles.formContainer}>
                <Input 
                  placeholder="Nome" 
                  value={name}
                  onChangeText={setName}
                />
                <Input 
                  placeholder="Descrição" 
                  value={description}
                  onChangeText={setDescription}
                  multiline={true}
                  numberOfLines={4}
                  textAlignVertical="top"
                  containerStyle={styles.containerInput}
                />
                <View style={styles.row}>
                  <View style={styles.priceColumn}>
                    <Input 
                      prefix="R$"
                      placeholder="0,00" 
                      value={price}
                      onChangeText={handlePriceChange}
                      keyboardType="numeric"
                      containerStyle={{ height: 40 }}
                    />
                  </View>
                  <View style={styles.qtyColumn}>
                    <View style={styles.quantityContainer}>
                      <TouchableOpacity onPress={handleDecrement} style={styles.quantityButton}>
                        <MinusIcon width={16} height={16} stroke="#6A46EB" />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{quantity}</Text>
                      <TouchableOpacity onPress={handleIncrement} style={styles.quantityButton}>
                        <PlusIcon width={16} height={16} stroke="#6A46EB" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

              </View>
            </ScrollView>

            <View style={styles.footerDivider} />

            <View style={styles.footer}>
              <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                <TrashIcon width={24} height={24} stroke="#DB4C4C" />
              </TouchableOpacity>
              <View>
                <Button 
                  title="Salvar" 
                  variant="primary" 
                  icon={CheckIcon}
                  onPress={handleSave} 
                  style={{ paddingHorizontal: 32 }}
                />
              </View>
            </View>

          </View>
        </View>
      </View >
    </Modal>
  );
}