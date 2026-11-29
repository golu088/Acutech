export interface IMedication {
  patient_medication_id: number;
  booking_id: number;
  item_id: number;
  medication: string;
  dose_qty: number;
  dose_qty_unit: number;
  drug_route_id: number;
  dose_duration: number;
  dose_duration_unit: number;
  STATUS: boolean;
  sos: string;
  Medicine_id: number;
  Medicine_type_id: number;
  primary_uom_id: number;
  secondary_uom_id: number;
  dose_summary: string;
  dose_frequency_code: string;
  remarks: string;
}
