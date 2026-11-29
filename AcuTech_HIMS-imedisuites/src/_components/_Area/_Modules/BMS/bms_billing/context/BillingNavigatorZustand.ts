import { create } from 'zustand';
import { IBillType, IOverallDiscountRes } from '../Ibms_billing';

export type Status = {
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  count: number;
};

export interface IOnClickBillingNavItem {
  billing_header_id: number;
  patient_encounter_id?: number;
  patient_id?:number,
  bill_type: IBillType;
  status?: 'Cancel';
  bill_status?: 'Final';
  flag?: IBillType;
  temp_bill_number?:string;
}

export interface IOnClickReqNavItem {
  requisition_header_id: number;
  bill_Type: IBillType;
  patient_id: number;
  patient_encounter_id: number;
  billing_header_id: number;
  requisition_number:string;
}

export interface IOnClickReqReturnNavItem {
  requisition_header_id: number;
  bill_Type: IBillType;
  patient_id: number;
  patient_encounter_id: number;
  requisition_number: string;
  requisition_date: string;
  status:"BILLED"|"REJECTED"|"CANCELLED",
  remarks: string;
}


interface BillingNavigatorState {
  // Discount lists
  overallDiscountList: IOverallDiscountRes[] | null;
  setOverallDiscountList: (data: IOverallDiscountRes[]) => void;
  
  departmentWiseDiscountList: IOverallDiscountRes[] | null;
  setDepartmentWiseDiscountList: (data: IOverallDiscountRes[]) => void;
  
  // Navigator status
  navigatorStatus: Status;
  setNavigatorStatus: (status: Partial<Status>) => void;
  
  // Navigation handlers
  onClickBillingNavItem: (res: IOnClickBillingNavItem) => void;
  onClickReqNavItem: (res: IOnClickReqNavItem) => void;
}

export const useBillingNavigatorStore = create<BillingNavigatorState>((set, get) => ({
  // Discount lists
  overallDiscountList: null,
  setOverallDiscountList: (data) => set({ overallDiscountList: data }),
  
  departmentWiseDiscountList: null,
  setDepartmentWiseDiscountList: (data) => set({ departmentWiseDiscountList: data }),
  
  // Navigator status
  navigatorStatus: {
    isLoading: false,
    isFetching: false,
    isError: false,
    count: 0,
  },
  setNavigatorStatus: (status) => set((state) => ({ 
    navigatorStatus: { ...state.navigatorStatus, ...status } 
  })),
  
  // Navigation handlers - these will be overridden by parent components
  onClickBillingNavItem: () => {},
  onClickReqNavItem: () => {},
}));

// Export a hook to set the navigation handlers from parent components
export const useSetBillingNavigatorHandlers = () => {
  const setOnClickBillingNavItem = useBillingNavigatorStore((state) => state.onClickBillingNavItem);
  const setOnClickReqNavItem = useBillingNavigatorStore((state) => state.onClickReqNavItem);
  
  return {
    setOnClickBillingNavItem,
    setOnClickReqNavItem,
  };
};
