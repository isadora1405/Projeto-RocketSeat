import { ServiceType } from "./serviceType";
import { StatusType } from "./statusType";

export interface BudgetItemType {
  id: string;
  client: string;
  title: string;
  items: ServiceType[];
  discountPct?: number;
  status: StatusType;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemViewModel extends BudgetItemType {
  formattedPrice: string;
}

export interface ItemsProps {
  data: ItemViewModel;
  onPress: () => void
}
