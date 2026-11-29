export type IHealthDocFilterPayload = {
  bill_type: "IPD" | "OPD"
  ref_number: string;
  refreshKey?: string;
  booking_id?: number | null
}

export interface IHealthDocPermission {
  add_allowed: boolean;
  view_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  print_allowed: boolean;
  download_allowed?: boolean;
  view_abha_link_bn?: boolean;
}
