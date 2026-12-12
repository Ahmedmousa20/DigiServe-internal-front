import { LINKED_ACCOUNT_STATUS_ENUM } from "@/enums/linked-account-enum";

// Interface for dropdowns, status badges, etc.
export interface LinkedAccountStatusOption {
  id: number;
  nameEn: string;
  nameAr: string;
  value: LINKED_ACCOUNT_STATUS_ENUM;
}
