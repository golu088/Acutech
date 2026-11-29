export interface IUom {
  uom_id: number;
  uom_group_id: number;
  uom_code: string;
  uom_display_name: string;
  uom_desc: string;
  value: string;
  conv_allow: boolean | number;
  uom_group_code: string;
  minimum_sale_quantity?: number;
  maximum_sale_quantity?: number;
}

export interface IUomConversionsValues {
  from_uom_id: number;
  from_uom_code: string;
  to_uom_id: number;
  to_uom_code: string;
  conversion_value: number;
}

export interface IDepartmentWiseUom {
  uom_id: number
  uom_group_id: number
  uom_code: string
  uom_desc: string
  value: number
  conv_allow: string
}
