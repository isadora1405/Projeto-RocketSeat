import { BudgetItemType } from './itemProps'

export type RootStackParamList = {
  Home: { newItem?: BudgetItemType } | undefined;
  NewBudget: { budgetToEdit?: BudgetItemType } | undefined;
  BudgetDetails: { budget?: BudgetItemType } | undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends
    RootStackParamList {}
  }
}