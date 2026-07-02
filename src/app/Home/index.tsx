import { BudgetItemType, ItemViewModel } from '@/types/itemProps';
import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { Header } from '@/components/Header';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { Items } from '@/components/Items';
import { FilterIcon } from '@/components/Icons/FilterIcon';
import { StatusType } from '@/types/statusType';
import { FilterModal } from '@/components/FilterModal';
import { SortType } from '@/types/sortType';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/types/navigation';
import { SearchIcon } from '@/components/Icons/SearchIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeStatuses, setActiveStatuses] = useState<StatusType[]>([]);
  const [activeSort, setActiveSort] = useState<SortType>('Mais recente');
  const [items, setItems] = useState<BudgetItemType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const route = useRoute<any>();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const loadStoredBudgets = async () => {
    try {
      const storedBudgets = await AsyncStorage.getItem('@solucoes_orcamentos');
      if (storedBudgets) {
        setItems(JSON.parse(storedBudgets));
      } else {
        setItems([]);
      }
    } catch (error) {
      console.log('Erro ao carregar orçamentos:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadStoredBudgets();
    }, [])
  );

  const formatMoney = (value: number) => {
    return value.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const getItemTotal = (item: BudgetItemType) => {
    const subtotal = item.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const discount = (subtotal * (item.discountPct || 0)) / 100;
    return subtotal - discount;
  };

 let processedData = items.filter(item => {
    const matchesStatus = activeStatuses.length === 0 || activeStatuses.includes(item.status);
    const searchLower = searchQuery.toLowerCase();
    const title = item.title?.toLowerCase() || '';
    const client = item.client?.toLowerCase() || '';
    
    const matchesSearch = title.includes(searchLower) || client.includes(searchLower);
    return matchesStatus && matchesSearch;
  });

  processedData.sort((a, b) => {
    const dateA = new Date(a.updatedAt).getTime();
    const dateB = new Date(b.updatedAt).getTime();

    switch (activeSort) {
      case 'Maior valor':
        return getItemTotal(b) - getItemTotal(a);
      
      case 'Menor valor':
        return getItemTotal(a) - getItemTotal(b);
      
      case 'Mais antigo':
        return dateA - dateB;
      
      case 'Mais recente':
      default:
        return dateB - dateA;
    }
  });

  const filteredItems = items.filter(item => {
    const matchesStatus = activeStatuses.length === 0 || activeStatuses.includes(item.status);
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      item.title?.toLowerCase().includes(searchLower) || 
      item.client?.toLowerCase().includes(searchLower);
    return matchesStatus && matchesSearch;
  });
  const draftItemsInFilter = filteredItems.filter(item => item.status === 'Rascunho');

 const subtitleText = draftItemsInFilter.length > 0 
    ? `Você tem ${draftItemsInFilter.length} ${draftItemsInFilter.length === 1 ? 'item' : 'itens'} em rascunho` 
    : "";

  const filteredData = activeStatuses.length === 0
    ? items
    : items.filter(item => activeStatuses.includes(item.status));

  const renderBudgetItem = ({ item }: { item: BudgetItemType }) => {
  const itemParaExibir: ItemViewModel = {
    ...item,
    formattedPrice: formatMoney(getItemTotal(item)) 
  };

  return (
    <Items 
      data={itemParaExibir} 
      onPress={() => navigation.navigate('BudgetDetails', { budget: item })} 
    />
  );
};

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.container}>
        
        <Header 
          title="Orçamentos" 
          subtitle={subtitleText}
          onNewPress={() => navigation.navigate('NewBudget')}
        />

        <View style={styles.divider} />

        <View style={styles.searchRow}>
          <Input 
            placeholder="Título ou cliente" 
            icon={SearchIcon} 
            containerStyle={{ flex: 1 }}
            onChangeText={setSearchQuery}
          />
          <Button 
            variant="iconOnly"
            icon={FilterIcon}
            onPress={() => setIsFilterOpen(true)}
          />
        </View>

        <FlatList
          data={processedData}
          keyExtractor={(item) => item.id}
          renderItem={renderBudgetItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        <FilterModal 
          visible={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          selectedStatuses={activeStatuses}
          selectedSort={activeSort}
          onApplyFilters={(statuses, sort) => {
            setActiveStatuses(statuses);
            setActiveSort(sort);
          }}
        />
        
      </View>
    </SafeAreaView>
  );
}