import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './styles';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Status } from '@/components/Status';
import { ChevronLeftIcon } from '@/components/Icons/ChevronLeftIcon';
import { GeneralIcon } from '@/components/Icons/GeneralIcon';
import { StatusTagIcon } from '@/components/Icons/StatusTagIcon';
import { ServicesIcon } from '@/components/Icons/ServicesIcon';
import { InvestmentIcon } from '@/components/Icons/InvestmentIcon';
import { EditIcon } from '@/components/Icons/EditIcon';
import { PlusIcon } from '@/components/Icons/PlusIcon';
import { StatusType } from '@/types/statusType';
import { CheckIcon } from '@/components/Icons/CheckIcon';
import { AddServiceModal } from '@/components/AddServiceModal';
import { ServiceType } from '@/types/serviceType';

export default function NewBudget() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const budgetToEdit = route.params?.budgetToEdit;

  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<StatusType>('Rascunho');
  const [isServiceModalVisible, setIsServiceModalVisible] = useState(false);
  const [servicesAdded, setServicesAdded] = useState<ServiceType[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [discountPercentage, setDiscountPercentage] = useState('');
  const availableStatuses: StatusType[] = ['Rascunho', 'Enviado', 'Aprovado', 'Recusado'];
  const servicesCount = servicesAdded.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = servicesAdded.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  useEffect(() => {
    if (budgetToEdit) {
      setTitle(budgetToEdit.title || '');
      setClient(budgetToEdit.client || '');
      setSelectedStatus(budgetToEdit.status || 'Rascunho');
      setServicesAdded(budgetToEdit.items || []);
      setDiscountPercentage(budgetToEdit.discountPct ? budgetToEdit.discountPct.toString() : '');
    }
  }, [budgetToEdit]);

  const truncateText = (text: string, limit: number) => {
    return text.length > limit ? `${text.substring(0, limit)}...` : text;
  };
  
  const percentNum = parseFloat(discountPercentage) || 0;
  const discountValue = (subtotal * percentNum) / 100;
  const totalValue = subtotal - discountValue;

  const formatMoney = (value: number) => {
    return value.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleAddService = (newService: ServiceType) => {
    setServicesAdded(prev => {
      const existingIndex = prev.findIndex(item => item.id === newService.id);
      
      if (existingIndex >= 0) {
        const updatedServices = [...prev];
        updatedServices[existingIndex] = newService;
        return updatedServices;
      }
      
      return [...prev, newService];
    });
  };

  const handleRemoveService = (id: string) => {
    setServicesAdded(prev => prev.filter(item => item.id !== id));
  };

  const handleEditService = (service: ServiceType) => {
    setSelectedService(service);
    setIsServiceModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const existingBudgets = await AsyncStorage.getItem('@solucoes_orcamentos');
      let budgetsArray = existingBudgets ? JSON.parse(existingBudgets) : [];
      
      if (budgetToEdit) {
        budgetsArray = budgetsArray.map((b: any) => {
          if (b.id === budgetToEdit.id) {
            return {
              ...b,
              title,
              client,
              items: servicesAdded,
              discountPct: parseFloat(discountPercentage) || 0,
              status: selectedStatus,
              updatedAt: new Date(),
            };
          }
          return b;
        });
      } else {
        const newItem = {
          id: Math.floor(Math.random() * 1000000).toString(),
          client,
          title,
          items: servicesAdded,
          discountPct: parseFloat(discountPercentage) || 0,
          status: selectedStatus,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        budgetsArray.unshift(newItem);
      }
      await AsyncStorage.setItem('@solucoes_orcamentos', JSON.stringify(budgetsArray));

      navigation.navigate('Home');
      
    } catch (error) {
      console.log('Erro ao salvar o orçamento:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <ChevronLeftIcon width={24} height={24} stroke={"#4A4A4A"} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Orçamento</Text>
        </View>

        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <GeneralIcon width={22} height={22} stroke="#6A46EB" />
            <Text style={styles.sectionTitle}>Informações gerais</Text>
          </View>
          <View style={styles.inputSection}>
            <Input 
              placeholder="Título" 
              value={title}
              onChangeText={setTitle}
            />

            <Input 
              placeholder="Cliente" 
              value={client}
              onChangeText={setClient}
            />
          </View>
          
        </View>

        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <StatusTagIcon width={22} height={22} stroke="#6A46EB" />
            <Text style={styles.sectionTitle}>Status</Text>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.statusGrid}>
              {availableStatuses.map((status) => {
                const isSelected = selectedStatus === status;
                return (
                  <TouchableOpacity 
                    key={status}
                    style={styles.statusItem}
                    activeOpacity={0.7}
                    onPress={() => setSelectedStatus(status)}
                  >
                    <View style={[styles.radio, isSelected && styles.radioSelected]} />
                    <Status type={status} />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

       <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <ServicesIcon width={22} height={22} stroke="#6C48FF" />
            <Text style={styles.sectionTitle}>Serviços inclusos</Text>
          </View>

          {servicesAdded.length > 0 ? (
            servicesAdded.map((item, index) => (
              <View key={item.id}>
                <View style={styles.serviceItem}>
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceTitle} numberOfLines={1}>{item.title}</Text>
                    <Text 
                      style={styles.serviceDescription} 
                      numberOfLines={1}
                    >{truncateText(item.description, 30)}</Text>
                  </View>

                  <View style={styles.servicePriceColumn}>
                    <Text style={styles.servicePrice}>
                      <Text style={styles.currency}>R$ </Text>
                      {formatMoney(item.price)}
                    </Text>
                    <Text style={styles.serviceQty}>Qt: {item.quantity}</Text>
                  </View>

                  <TouchableOpacity 
                    style={styles.editButton} 
                    onPress={() => handleEditService(item)}
                  >
                    <EditIcon width={22} height={22} stroke="#6C48FF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <Text style={{ padding: 16, color: '#999' }}>Nenhum serviço adicionado.</Text>
          )}
          <View style={styles.serviceButton}>
            <Button 
              title="Adicionar serviço" 
              variant="outline"
              icon={PlusIcon}
              onPress={() => setIsServiceModalVisible(true)} 
            />
          </View>
        </View>

        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <InvestmentIcon width={22} height={22} stroke="#6C48FF" />
            <Text style={styles.sectionTitle}>Investimento</Text>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.investmentRow}>
              <Text style={styles.labelMain}>
                Subtotal
              </Text>
              <View style={styles.subtotalRight}>
                <Text style={styles.itemsCounter}>
                  {servicesCount} {servicesCount === 1 ? 'item' : 'itens'}
                </Text>
                <Text style={styles.valueText}>
                  <Text style={styles.currency}>R$ </Text>
                  {formatMoney(subtotal)}
                </Text>
              </View>
            </View>

            <View style={styles.investmentRow}>
              <Text style={styles.labelMain}>
                Desconto
              </Text>
              <View style={styles.discountRowRight}>
                  <View style={styles.discountInput}>
                      <TextInput
                          style={styles.discountTextInput}
                          value={discountPercentage}
                          onChangeText={setDiscountPercentage}
                          keyboardType="numeric"
                          maxLength={2}
                      />

                      <Text style={styles.discountPercent}>
                          %
                      </Text>
                  </View>
                  <Text style={styles.valueTextDiscount}>
                    <Text style={styles.currencyDiscount}>- R$ </Text>
                    {formatMoney(discountValue)}
                  </Text>
              </View>
            </View>

            <View style={styles.fullDivider} />

            <View style={styles.totalContainer}>
              <View style={styles.totalRow}>
                <Text style={styles.labelTotalBold}>
                  Valor total
                </Text>
                <View style={styles.totalRight}>
                  {discountValue > 0 && (
                    <Text style={styles.originalTotalText}>
                      R$ {formatMoney(subtotal)}
                    </Text>
                  )}
                  <Text style={styles.valueTextTotal}>
                    <Text style={styles.currencyTotal}>R$</Text> {formatMoney(totalValue)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.fullDivider} />

      <View style={styles.footer}>
        <View>
          <Button title="Cancelar" variant="outline" onPress={() => navigation.goBack()} />
        </View>
        <View>
          <Button icon= {CheckIcon} title="Salvar" variant="primary" onPress={handleSave} />
        </View>
      </View>

      <AddServiceModal 
        visible={isServiceModalVisible} 
        onClose={() => {
          setSelectedService(null);
          setIsServiceModalVisible(false);
        }}
        onSave={handleAddService}
        serviceToEdit={selectedService}
        onDelete={handleRemoveService}
      />
    </SafeAreaView>
  );
}