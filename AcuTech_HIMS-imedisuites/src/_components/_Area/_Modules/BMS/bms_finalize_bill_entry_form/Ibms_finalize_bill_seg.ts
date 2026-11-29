import { ICellRendererParams } from "ag-grid-community";

export interface IBillSettleGrid{
    serial_no:number;
    bill_date_time:Date |string;
    department:string;
    item_name: string;
    doctor:string;
    quantity:string;
    price:string |null;
    line_amount:string|null;
    discount_percent: string |null;
    discount:string | null;
    tax_code: string |null;
    tax_amount:string | null;
    final_line_amount:string | null;
}
export interface ICellClicked{
   
}
