import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISupplierListTabs {
    tab_supplier_list?: ISupplierListTabDetails | undefined;
}

export interface ISupplierListColumnDetails {
    lbl_supplier_name?: ISegmentColumnValue;
    lbl_supplier_code?: ISegmentColumnValue;
    lbl_supplier_display_name?: ISegmentColumnValue;
    lbl_supplier_number?: ISegmentColumnValue;
    lbl_supplier_type_id?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_edit?: ISegmentColumnValue
}
export type ISupplierListTabDetails = {
    columns?: ISupplierListColumnDetails

} & ISegmentTabs;


export interface IProps {
    supplierList: ISupplierListData[];
    tab_supplier_list?: ISupplierListTabDetails | undefined;
}
export interface ISupplierListData {
    supplier_name: string | undefined;
    supplier_code: string | undefined;
    supplier_display_name: string | undefined;
    supplier_number?: number | null | undefined;
    supplier_type_name?: number | null | undefined;
    status: boolean;
    supplier_id: number;
}