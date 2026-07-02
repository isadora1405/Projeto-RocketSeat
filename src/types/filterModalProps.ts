import { SortType } from "./sortType";
import { StatusType } from "./statusType";

export interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  selectedStatuses: StatusType[];
  selectedSort: SortType;
  onApplyFilters: (statuses: StatusType[], sort: SortType) => void;
}