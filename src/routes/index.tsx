import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/types/navigation';
import Home from '@/app/Home';
import NewBudget from '@/app/NewBudget';
import { BudgetDetails } from '@/app/BudgetDetails';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="NewBudget" component={NewBudget} />
        <Stack.Screen name="BudgetDetails" component={BudgetDetails}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}