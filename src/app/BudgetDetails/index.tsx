import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { ChevronLeftIcon } from '@/components/Icons/ChevronLeftIcon';
import { CopyIcon } from '@/components/Icons/CopyIcon';
import { SendIcon } from '@/components/Icons/SendIcon';
import { Status } from '@/components/Status';
import { GeneralIcon } from '@/components/Icons/GeneralIcon';
import { ServicesIcon } from '@/components/Icons/ServicesIcon';
import { InvestmentIcon } from '@/components/Icons/InvestmentIcon';
import { TrashIcon } from '@/components/Icons/TrashIcon';
import { EditIcon } from '@/components/Icons/EditIcon';
import { Button } from '@/components/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setStringAsync } from 'expo-clipboard';

export function BudgetDetails() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { budget } = route.params;

  const formatDate = (dateInput?: Date | string) => {
    if (!dateInput) return '--/--/----';
    const date = new Date(dateInput);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const subtotal = budget?.items?.reduce((acc: number, item: any) => {
    return acc + (item.price * (item.quantity || 1));
  }, 0) || 0;

  const discountPct = budget?.discountPct || 0;
  const discountValue = subtotal * (discountPct / 100);
  const finalTotal = subtotal - discountValue;
  const formatMoney = (value: number) => value.toFixed(2).replace('.', ',');

  const handleDelete = () => {
    Alert.alert(
      "Excluir Orçamento",
      "Tem certeza que deseja excluir este orçamento de forma permanente?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive", 
          onPress: async () => {
            try {
              const storedBudgets = await AsyncStorage.getItem('@solucoes_orcamentos');
              if (storedBudgets) {
                const budgetsArray = JSON.parse(storedBudgets);
                const updatedBudgets = budgetsArray.filter((b: any) => b.id !== budget.id);
                await AsyncStorage.setItem('@solucoes_orcamentos', JSON.stringify(updatedBudgets));
                
                navigation.goBack();
              }
            } catch (error) {
              Alert.alert("Erro", "Não foi possível excluir o orçamento.");
            }
          }
        }
      ]
    );
  };

  const handleCopy = async () => {
    const itemsText = budget?.items && budget.items.length > 0
      ? budget.items.map((item: any) => 
          `▪ ${item.title} (Qt: ${item.quantity})\n  ${item.description ? item.description + '\n  ' : ''}Valor unitário: R$ ${formatMoney(item.price)}`
        ).join('\n\n')
      : 'Nenhum serviço adicionado.';

    const textToCopy = `
      ORÇAMENTO #${budget?.id ? budget.id.slice(0, 5) : '0000'}
      Status: ${budget?.status || 'Rascunho'}

      INFORMAÇÕES GERAIS
      Título: ${budget?.title || 'Sem título'}
      Cliente: ${budget?.client || 'Não informado'}
      Data: ${formatDate(budget?.createdAt)}

      SERVIÇOS INCLUSOS
      ${itemsText}

      INVESTIMENTO
      Subtotal: R$ ${formatMoney(subtotal)}
      ${discountPct > 0 ? `Desconto: ${discountPct}% off (- R$ ${formatMoney(discountValue)})\n` : ''}
      TOTAL: R$ ${formatMoney(finalTotal)}
    `.trim();

    await setStringAsync(textToCopy);
    
    Alert.alert("Copiado!", "Todos os detalhes do orçamento foram copiados para a área de transferência.");
  };

  const handleEdit = () => {
    navigation.navigate('NewBudget', { budgetToEdit: budget });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Confira o orçamento #${budget?.id?.slice(0, 5)} para ${budget?.client} no valor de R$ ${formatMoney(finalTotal)}.`,
      });
    } catch (error) {
      console.log('Erro ao compartilhar', error);
    }
  };

 return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <ChevronLeftIcon stroke="#4A4A4A" width={24} height={24} />
            </TouchableOpacity>
            
            <Text style={styles.headerTitle} numberOfLines={1}>
              Orçamento #{budget?.id ? budget.id.slice(0, 5) : '0000'}
            </Text>
          </View>

          <View>
            <Status type={budget?.status || 'Rascunho'} />
          </View>
          
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}>
          <View style={styles.cardsWrapper}>
            <View style={styles.infoCard}>
              <View style={styles.infoCardHeader}>
                <View style={styles.iconWrapper}>
                  <GeneralIcon stroke="#6A46EB" width={20} height={20} />
                </View>
                <Text style={styles.infoCardTitle}>
                  {budget?.title || 'Sem título'}
                </Text>
              </View>

              <View style={styles.infoCardBody}>
                <View style={styles.infoRow}>
                  <View style={styles.infoColumn}>
                    <Text style={styles.infoLabel}>Cliente</Text>
                    <Text style={styles.infoValue} numberOfLines={1}>
                      {budget?.client || 'Não informado'}
                    </Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoColumn}>
                    <Text style={styles.infoLabel}>Criado em</Text>
                    <Text style={styles.infoValue}>
                      {formatDate(budget?.createdAt)}
                    </Text>
                  </View>
                  <View style={styles.infoColumn}>
                    <Text style={styles.infoLabel}>Atualizado em</Text>
                    <Text style={styles.infoValue}>
                      {formatDate(budget?.updatedAt)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.servicesCard}>
              <View style={styles.servicesCardHeader}>
                <ServicesIcon width={16} height={16} />
                <Text style={styles.servicesCardTitle}>Serviços inclusos</Text>
              </View>
              <View style={styles.servicesList}>
                {budget?.items && budget.items.length > 0 ? (
                  budget.items.map((item: any, index: number) => (
                    <View key={item.id || index} style={styles.serviceItem}>
                      <View style={styles.serviceInfo}>
                        <Text style={styles.serviceTitle} numberOfLines={1}>
                          {item.title}
                        </Text>
                        <Text style={styles.serviceDescription}>
                          {item.description || 'Sem descrição'}
                        </Text>
                      </View>
                      <View style={styles.servicePriceContainer}>
                        <View style={styles.servicePriceRow}>
                          <Text style={styles.serviceCurrency}>R$</Text>
                          <Text style={styles.servicePrice} numberOfLines={1}>
                            {item.price.toFixed(2).replace('.', ',')}
                          </Text>
                        </View>
                        <Text style={styles.serviceQty}>Qt: {item.quantity}</Text>
                      </View>

                    </View>
                  ))
                ) : (
                  <Text style={styles.serviceDescription}>Nenhum serviço adicionado.</Text>
                )}
              </View>
            </View>

            <View style={styles.investmentCard}>
              <View style={styles.investmentIconWrapper}>
                <InvestmentIcon stroke="#6A46EB" width={20} height={20} />
              </View>
              <View style={styles.investmentContent}>
                <View style={styles.investmentRow}>
                  <Text style={styles.investmentLabel}>Subtotal</Text>
                  <Text style={styles.investmentSubtotalValue}>
                    R$ {formatMoney(subtotal)}
                  </Text>
                </View>
                {discountPct > 0 && (
                  <View style={styles.investmentRow}>
                    <View style={styles.discountGroup}>
                      <Text style={styles.investmentLabel}>Desconto</Text>
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountBadgeText}>{discountPct}% off</Text>
                      </View>
                    </View>
                    <Text style={styles.discountValueText}>
                      - R$ {formatMoney(discountValue)}
                    </Text>
                  </View>
                )}

                <View style={styles.investmentDivider} />

                <View style={styles.investmentRow}>
                  <Text style={styles.totalLabel}>Investimento total</Text>
                  <View style={styles.totalValueContainer}>
                    <Text style={styles.totalCurrency}>R$</Text>
                    <Text style={styles.totalValueText}>
                      {formatMoney(finalTotal)}
                    </Text>
                  </View>
                </View>

              </View>
            </View>
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.iconButton} 
            onPress={handleDelete}
          >
            <TrashIcon stroke="#DB4D4D" width={24} height={24} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.iconButton} 
            onPress={handleCopy}
          >
            <CopyIcon stroke="#6A46EB" width={24} height={24} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.iconButton} 
            onPress={handleEdit}
          >
            <EditIcon stroke="#6A46EB" width={24} height={24} />
          </TouchableOpacity>

          <View style={styles.shareButtonContainer}>
            <Button
              title="Compartilhar"
              icon={SendIcon}
              onPress={handleShare}
            />
          </View>
          
        </View>

      </View>
    </SafeAreaView>
  );
}