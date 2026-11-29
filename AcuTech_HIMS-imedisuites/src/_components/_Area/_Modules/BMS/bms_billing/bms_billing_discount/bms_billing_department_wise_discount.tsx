import React from "react";
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Modal,
  ModalDialog,
  ModalClose,
  Grid,
  Box,
  Divider,
  Typography,
  Tooltip,
  Stack,
} from "@mui/joy";
import {
  CSSDialogTitle,
  mobileModelCSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import {
  CellSpanModule,
  ClientSideRowModelModule,
  ColDef,
  ICellEditorParams,
  ICellRendererParams,
  IHeaderParams,
  ModuleRegistry,
  ValidationModule,
  ValueFormatterParams,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";

ModuleRegistry.registerModules([
  CellSpanModule,
  ClientSideRowModelModule,
  ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
]);
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IBillDtails, IItemDiscountRow, IOverallDiscountData, IOverallDiscountRes } from "../Ibms_billing";
import { toast } from "react-toastify";
import useSession from "../../../../../../_authentication/useSession";
import { useBillingNavigatorStore } from "../context/BillingNavigatorZustand";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import LayoutSet2 from "../../../../../_Layouts/LayoutSet2";
import {
  SVG_Equipment_Icon,
  SVG_Female_Icon,
  SVG_Male_Icon,
} from "../../../../_Svgs/CustomSvg";
import Image from "next/image";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

interface BillingRow {
  ref_id: string;
  department: string;
  department_id: number | string;
  item: string;
  rate: number;
  uom: string;
  qty: number;
  billing_amount: number;
  item_discount: number;
  item_discount_percent: number;
  mou_discount: number;
  mou_discount_percent: number;
  disallowed: number;
  disallowed_percent: number;
  header_discount: number;
  header_discount_percent: number;
  org_discount: number;
  org_discount_percent: number;
  consultant_discount: number;
  consultant_discount_percent: number;
  payable_after_discount: number;
  final_line_amount: number;
  price_list_discount_allowed?: boolean;
  discounts: any[];
  [key: string]: any;
}

interface IDeptEntryRow {
  department_id: number | string;
  department_name: string;
  billing_amount: number;
  main_billing_amount: number;
  serial_no?: number;
  discount_type_id?: string | number | null;
  discount_type_code?: string;
  discount_type_name?: string;
  discount_rate_percent?: number | null | string;
  discount_amount?: number | null | string;
  ddl_discount_approved_by?: any | null;
  txt_notes?: string;
  ddl_given_by_user_id?: number | null;
  discount_rate_percent_display?: string;
  discount_amount_display?: string;
}

const discountColumnMap: Record<string, { field: string; percentField: string }> = {
  ITEM_DISC: { field: "item_discount", percentField: "item_discount_percent" },
  MOU_DISC: { field: "mou_discount", percentField: "mou_discount_percent" },
  DIS_DISC: { field: "disallowed", percentField: "disallowed_percent" },
  HEAD_DISC: { field: "header_discount", percentField: "header_discount_percent" },
  ORG_DISC: { field: "org_discount", percentField: "org_discount_percent" },
  CONSU_DISC: { field: "consultant_discount", percentField: "consultant_discount_percent" },
};

const CustomPreviewHeader = React.memo((props: IHeaderParams) => {
  const field = props.column.getColDef().field;
  const totals = props.context?.totalsCount;
  let total = 0;
  switch (field) {
    case "item_discount": total = totals?.item_discount ?? 0; break;
    case "mou_discount": total = totals?.mou_discount ?? 0; break;
    case "header_discount": total = totals?.header_discount ?? 0; break;
    case "org_discount": total = totals?.org_discount ?? 0; break;
    case "disallowed": total = totals?.disallowed_discount ?? 0; break;
    case "final_line_amount": total = totals?.payable ?? 0; break;
    case "billing_amount": total = totals?.line_amount ?? 0; break;
    case "consultant_discount": total = totals?.consultant_discount ?? 0; break;
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", width: "100%", marginRight: "7px" }}>
      <div>{props.displayName}</div>
      <div style={{ fontSize: "0.9em", color: "#fff" }}>₹{total.toFixed(2)}</div>
    </div>
  );
});
CustomPreviewHeader.displayName = "CustomPreviewHeader";

const DiscountCell = ({ amount, percent }: { amount: number; percent: number }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
    <span style={{ color: "orange", minWidth: "39px" }}>{Number(percent ?? 0).toFixed(2)}%</span>
    <span style={{ color: "gray" }}>|</span>
    <span style={{ color: "green" }}>{Number(amount ?? 0).toFixed(2)} ₹</span>
  </div>
);

interface IProps {
  onClose: (isApply?: boolean) => void;
  rawData: IOverallDiscountData[] | [];
  billdetails: IBillDtails;
  patientTempDetail: IPatientRegDetailsTem1;
}

const Bms_billing_department_wise_discount = ({
  onClose,
  patientTempDetail,
  rawData,
  billdetails,
}: IProps) => {
  const { session } = useSession();
  const setOverallDiscountList = useBillingNavigatorStore(state => state.setOverallDiscountList);

  const entryGridRef = React.useRef<AgGridReact<IDeptEntryRow>>(null);
  const previewGridRef = React.useRef<AgGridReact<BillingRow>>(null);
  const previewRowDataRef = React.useRef<BillingRow[]>([]);

  const [segmentProps, setSegmentProps] = React.useState({ isLoading: false });
  const [patientDetail, setPatientDetail] = React.useState<IPatientRegDetailsTem1>();
  const [previewRowData, setPreviewRowData] = React.useState<BillingRow[]>([]);
  const [entryRowData, setEntryRowData] = React.useState<IDeptEntryRow[]>([]);



  const { data: tempDiscountType, isLoading: discountTypesLoading } = useQuery<any[]>({
    queryKey: ["CustomerTypeKey"],
    queryFn: async () => {
      const res = await GetCommonValueEP("ALL_DISCOUNT_TYPE", true, 5, 1);
      return res?.data ?? [];
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "bms_billing_dept_discount"],
    queryFn: async () => {
      const res = await GetEmployeesAgainstEmpTypeEP(0, "", 0, "", 0, "", "DISCOUNT_EMPLOYEES", true, 5, 1);
      return res?.data;
    },
  });

  const billingHeaderId = React.useMemo(() => billdetails?.billing_header_id ?? 0, [billdetails]);
  const bill_type = React.useMemo(() => billdetails?.bill_type, [billdetails]);
  const billing_num = React.useMemo(() => billdetails?.billing_number, [billdetails]);

  const mapRawToBillingRows = React.useMemo<BillingRow[]>(() => {
    return (rawData ?? []).map((item) => {
      const discountList = item?.item_discount_list ?? [];
      const row: BillingRow = {
        ref_id: item?.ref_id,
        department: item?.department ?? "",
        department_id: item?.department_id ?? item?.department ?? "",
        item: item?.item ?? "",
        rate: item?.rate ?? 0,
        uom: item?.uom ?? "",
        qty: item?.qty ?? 0,
        billing_amount: item?.billing_amount ?? 0,
        item_discount: 0, item_discount_percent: 0,
        mou_discount: 0, mou_discount_percent: 0,
        disallowed: 0, disallowed_percent: 0,
        header_discount: 0, header_discount_percent: 0,
        org_discount: 0, org_discount_percent: 0,
        consultant_discount: 0, consultant_discount_percent: 0,
        payable_after_discount: 0,
        final_line_amount: 0,
        discounts: [],
        price_list_discount_allowed: item?.price_list_discount_allowed ?? true,
      };

      discountList.forEach((disc: any) => {
        const percent = Number(disc.discount_percent || 0);
        const amount = Number(disc.discount_amount || 0);
        switch (disc.code) {
          case "ITEM_DISC": row.item_discount_percent = percent; row.item_discount = amount; break;
          case "MOU_DISC": row.mou_discount_percent = percent; row.mou_discount = amount; break;
          case "DIS_DISC": row.disallowed_percent = percent; row.disallowed = amount; break;
          case "HEAD_DISC": row.header_discount_percent = percent; row.header_discount = amount; break;
          case "ORG_DISC": row.org_discount_percent = percent; row.org_discount = amount; break;
          case "CONSU_DISC": row.consultant_discount_percent = percent; row.consultant_discount = amount; break;
        }
      });

      row.discounts = discountList.map((disc: any) => ({
        discount_type_id: disc.id,
        discount_type_code: disc.code,
        discount_type_name: disc.value,
        discount_rate_percent: Number(disc.discount_percent || 0),
        discount_amount: Number(disc.discount_amount || 0),
        billing_discount_id: disc.billing_discount_id ?? null,
      }));

      const total =
        row.item_discount +
        row.mou_discount +
        row.disallowed +
        row.header_discount +
        row.org_discount +
        (row.consultant_discount ?? 0);
      row.final_line_amount = row.billing_amount - total;
      row.payable_after_discount = row.final_line_amount;
      return row;
    });
  }, [rawData]);

  const deptBillingTotals = React.useMemo<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    mapRawToBillingRows.forEach((row) => {
      if (!row?.price_list_discount_allowed) {
        return;
      }
      const key = String(row.department_id);
      map[key] = (map[key] ?? 0) + Number(row.billing_amount ?? 0);
    });
    return map;
  }, [mapRawToBillingRows]);

  const deptBillingAmountMain= React.useMemo<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    mapRawToBillingRows.forEach((row) => {
      const key = String(row.department_id);
      map[key] = (map[key] ?? 0) + Number(row.billing_amount ?? 0);
    });
    return map;
  }, [mapRawToBillingRows]);

  const deptBillingTotalsRef = React.useRef(deptBillingTotals);
  React.useEffect(() => {
    deptBillingTotalsRef.current = deptBillingTotals;
  }, [deptBillingTotals]);

  React.useEffect(() => {
    const rows = mapRawToBillingRows;
    setPreviewRowData(rows);
    previewRowDataRef.current = rows;
  }, [mapRawToBillingRows]);

  const filteredDiscountTypes = React.useMemo(() => {
    if (!tempDiscountType) return [];
    return tempDiscountType.filter(
      (dt) => dt.code !== "MOU_DISC" && dt.code !== "DIS_DISC"
    );
  }, [tempDiscountType]);

  const existingDeptDiscountLookup = React.useMemo<
    Record<string, Record<string, { percent: number; amount: number; billing_discount_id: any }>>
  >(() => {
    const lookup: Record<string, Record<string, { percent: number; amount: number; billing_discount_id: any }>> = {};

    (rawData ?? []).forEach((item: any) => {
      const deptId = String(item.department_id ?? item.department ?? "");
      if (!lookup[deptId]) lookup[deptId] = {};

      (item.item_discount_list ?? []).forEach((disc: any) => {
        const code = disc.code as string;
        if (!code) return;
        if (!lookup[deptId][code] || Number(disc.discount_percent || 0) > 0) {
          lookup[deptId][code] = {
            percent: Number(disc.discount_percent || 0),
            amount: Number(disc.discount_amount || 0),
            billing_discount_id: disc.billing_discount_id ?? null,
          };
        }
      });
    });

    const deptCodeAmountSums: Record<string, Record<string, number>> = {};
    (rawData ?? []).forEach((item: any) => {
      const deptId = String(item.department_id ?? item.department ?? "");
      if (!deptCodeAmountSums[deptId]) deptCodeAmountSums[deptId] = {};
      (item.item_discount_list ?? []).forEach((disc: any) => {
        const code = disc.code as string;
        if (!code) return;
        deptCodeAmountSums[deptId][code] =
          (deptCodeAmountSums[deptId][code] ?? 0) + Number(disc.discount_amount || 0);
      });
    });

    Object.keys(lookup).forEach((deptId) => {
      Object.keys(lookup[deptId]).forEach((code) => {
        lookup[deptId][code].amount = deptCodeAmountSums[deptId]?.[code] ?? lookup[deptId][code].amount;
      });
    });

    return lookup;
  }, [rawData]);

  React.useEffect(() => {
    if (!filteredDiscountTypes.length) return;

    const deptSet = new Map<string, string>();
    mapRawToBillingRows.forEach((row) => {
      deptSet.set(String(row.department_id), row.department);
    });

    const visibleDeptKeys = Array.from(deptSet.keys()).filter(
      (deptId) => Number(deptBillingTotals[deptId] ?? 0) > 0
    );

    const rows: IDeptEntryRow[] = [];

    visibleDeptKeys.forEach((deptId, index) => {
      const deptName = deptSet.get(deptId) ?? "";
      const serialNo = index + 1;

      filteredDiscountTypes.forEach((dt) => {
        const existing = existingDeptDiscountLookup[deptId]?.[dt.code];
        const existingPercent = existing?.percent ?? null;
        const existingAmount = existing?.amount ?? null;

        // ✅ FIX: Match by department_id + discount code directly
        const matchingRawItem = (rawData ?? []).find(
          (r: any) => String(r.department_id ?? r.department ?? "") === deptId
        );

        const rawDeptDiscount = (matchingRawItem?.item_discount_list ?? []).find(
          (d: any) => d.code === dt.code
        );

        rows.push({
          department_id: deptId,
          department_name: deptName,
          billing_amount: deptBillingTotals[deptId] ?? 0,
          main_billing_amount: deptBillingAmountMain[deptId] ?? 0,
          serial_no: serialNo,
          discount_type_id: dt.id,
          discount_type_code: dt.code,
          discount_type_name: dt.value,
          discount_rate_percent:
            existingPercent && existingPercent > 0 ? existingPercent : null,
          discount_amount:
            existingAmount && existingAmount > 0 ? existingAmount : null,
          ddl_discount_approved_by:
            rawDeptDiscount?.ddl_discount_approved_by ?? null,  // ✅ Ab sahi milega
          txt_notes: rawDeptDiscount?.txt_notes ?? "",
          ddl_given_by_user_id: session?.user_id ?? null,
          discount_rate_percent_display:
            existingPercent && existingPercent > 0
              ? Number(existingPercent).toFixed(2)
              : "",
          discount_amount_display:
            existingAmount && existingAmount > 0
              ? Number(existingAmount).toFixed(2)
              : "",
        });
      });
    });

    setEntryRowData(rows);
  }, [filteredDiscountTypes, mapRawToBillingRows, deptBillingTotals, session?.user_id, existingDeptDiscountLookup]);


  // const recalcPreviewRows = React.useCallback(
  //   (allEntries: IDeptEntryRow[], changedDeptId?: string) => {
  //     setPreviewRowData((prev) => {
  //       const next = [...prev];

  //       const changedDeptRows = next.filter(
  //         (x) => String(x.department_id) === String(changedDeptId)
  //       );
  //       const allowedDeptRows = changedDeptRows.filter(
  //         (x) => x?.price_list_discount_allowed === true
  //       );
  //       const lastAllowedRow = allowedDeptRows[allowedDeptRows.length - 1];
  //       const distributedTracker: Record<string, number> = {};

  //       const updatedRows = next.map((row) => {
  //         if (
  //           changedDeptId !== undefined &&
  //           String(row.department_id) !== String(changedDeptId)
  //         ) {
  //           return row;
  //         }

  //         const updatedRow = { ...row };

  //         if (!updatedRow?.price_list_discount_allowed) {
  //           return {
  //             ...updatedRow,
  //             final_line_amount: Number(updatedRow.billing_amount ?? 0),
  //             payable_after_discount: Number(updatedRow.billing_amount ?? 0),
  //           };
  //         }

  //         const lineAmt = Number(
  //           updatedRow.billing_amount ?? updatedRow.qty * updatedRow.rate
  //         );
  //         const deptTotal =
  //           deptBillingTotalsRef.current[String(updatedRow.department_id)] ?? 0;

  //         const discountMap = new Map<string, any>();
  //         (updatedRow.discounts || []).forEach((d: any) => {
  //           discountMap.set(d.discount_type_code, { ...d });
  //         });

  //         const isLastRow = lastAllowedRow?.ref_id === updatedRow?.ref_id;

  //         allEntries
  //           .filter(
  //             (entry) =>
  //               String(entry.department_id) === String(updatedRow.department_id)
  //           )
  //           .forEach((entry) => {
  //             const code = entry.discount_type_code as string;
  //             const percent = Number(entry.discount_rate_percent ?? 0);
  //             const amount = Number(entry.discount_amount ?? 0);

  //             if (percent === 0 && amount === 0) {
  //               const existing = discountMap.get(code);
  //               discountMap.set(code, {
  //                 ...(existing ?? {}),
  //                 discount_type_id: entry.discount_type_id ?? null,
  //                 discount_rate_percent: 0,
  //                 discount_amount: 0,
  //                 discount_type_code: code,
  //                 discount_type_name: entry.discount_type_name ?? "",
  //                 billing_discount_id: existing?.billing_discount_id ?? null,
  //               });

  //               switch (code) {
  //                 case "ITEM_DISC":
  //                   updatedRow.item_discount_percent = 0;
  //                   updatedRow.item_discount = 0;
  //                   break;
  //                 case "HEAD_DISC":
  //                   updatedRow.header_discount_percent = 0;
  //                   updatedRow.header_discount = 0;
  //                   break;
  //                 case "ORG_DISC":
  //                   updatedRow.org_discount_percent = 0;
  //                   updatedRow.org_discount = 0;
  //                   break;
  //                 case "CONSU_DISC":
  //                   updatedRow.consultant_discount_percent = 0;
  //                   updatedRow.consultant_discount = 0;
  //                   break;
  //               }
  //               return;
  //             }

  //             let calculatedAmount = 0;

  //             if (percent > 0) {
  //               const exactAmount = (deptTotal * percent) / 100;

  //               if (isLastRow) {
  //                 calculatedAmount = Number(
  //                   (exactAmount - (distributedTracker[code] ?? 0)).toFixed(2)
  //                 );
  //               } else {
  //                 calculatedAmount = Number(
  //                   ((lineAmt / deptTotal) * exactAmount).toFixed(2)
  //                 );
  //                 distributedTracker[code] = Number(
  //                   ((distributedTracker[code] ?? 0) + calculatedAmount).toFixed(2)
  //                 );
  //               }
  //             } else if (amount > 0 && deptTotal > 0) {
  //               if (isLastRow) {
  //                 calculatedAmount = Number(
  //                   (amount - (distributedTracker[code] ?? 0)).toFixed(2)
  //                 );
  //               } else {
  //                 calculatedAmount = Number(
  //                   ((lineAmt / deptTotal) * amount).toFixed(2)
  //                 );
  //                 distributedTracker[code] = Number(
  //                   ((distributedTracker[code] ?? 0) + calculatedAmount).toFixed(2)
  //                 );
  //               }
  //             }

  //             const existing = discountMap.get(code);
  //             discountMap.set(code, {
  //               ...(existing ?? {}),
  //               discount_type_id: entry.discount_type_id ?? null,
  //               discount_rate_percent: percent,
  //               discount_amount: calculatedAmount,
  //               discount_type_code: code,
  //               discount_type_name: entry.discount_type_name ?? "",
  //               billing_discount_id: existing?.billing_discount_id ?? null,
  //             });

  //             switch (code) {
  //               case "ITEM_DISC":
  //                 updatedRow.item_discount_percent = percent;
  //                 updatedRow.item_discount = calculatedAmount;
  //                 break;
  //               case "HEAD_DISC":
  //                 updatedRow.header_discount_percent = percent;
  //                 updatedRow.header_discount = calculatedAmount;
  //                 break;
  //               case "ORG_DISC":
  //                 updatedRow.org_discount_percent = percent;
  //                 updatedRow.org_discount = calculatedAmount;
  //                 break;
  //               case "CONSU_DISC":
  //                 updatedRow.consultant_discount_percent = percent;
  //                 updatedRow.consultant_discount = calculatedAmount;
  //                 break;
  //             }
  //           });

  //         const allDiscounts = Array.from(discountMap.values());
  //         const totalDiscount = allDiscounts.reduce(
  //           (sum, d) => sum + Number(d.discount_amount || 0),
  //           0
  //         );

  //         updatedRow.final_line_amount = Number((lineAmt - totalDiscount).toFixed(2));
  //         updatedRow.payable_after_discount = updatedRow.final_line_amount;
  //         updatedRow.discounts = allDiscounts;

  //         return updatedRow;
  //       });

  //       previewRowDataRef.current = updatedRows;
  //       return updatedRows;
  //     });
  //   },
  //   []
  // );


  const recalcPreviewRows = React.useCallback(
    (allEntries: IDeptEntryRow[], changedDeptId?: string) => {
      setPreviewRowData((prev) => {
        const next = [...prev];

        const changedDeptRows = next.filter(
          (x) => String(x.department_id) === String(changedDeptId)
        );
        const allowedDeptRows = changedDeptRows.filter(
          (x) => x?.price_list_discount_allowed === true
        );
        const lastAllowedRow = allowedDeptRows[allowedDeptRows.length - 1];

        // ✅ FIX: Per discount-code alag tracker
        const distributedTracker: Record<string, number> = {};

        const updatedRows = next.map((row) => {
          if (
            changedDeptId !== undefined &&
            String(row.department_id) !== String(changedDeptId)
          ) {
            return row;
          }

          const updatedRow = { ...row };

          if (!updatedRow?.price_list_discount_allowed) {
            return {
              ...updatedRow,
              final_line_amount: Number(updatedRow.billing_amount ?? 0),
              payable_after_discount: Number(updatedRow.billing_amount ?? 0),
            };
          }

          const lineAmt = Number(
            updatedRow.billing_amount ?? updatedRow.qty * updatedRow.rate
          );
          const deptTotal =
            deptBillingTotalsRef.current[String(updatedRow.department_id)] ?? 0;

          const discountMap = new Map<string, any>();
          (updatedRow.discounts || []).forEach((d: any) => {
            discountMap.set(d.discount_type_code, { ...d });
          });

          const isLastRow = lastAllowedRow?.ref_id === updatedRow?.ref_id;

          allEntries
            .filter(
              (entry) =>
                String(entry.department_id) === String(updatedRow.department_id)
            )
            .forEach((entry) => {
              const code = entry.discount_type_code as string;
              const percent = Number(entry.discount_rate_percent ?? 0);
              const amount = Number(entry.discount_amount ?? 0);

              if (percent === 0 && amount === 0) {
                const existing = discountMap.get(code);
                discountMap.set(code, {
                  ...(existing ?? {}),
                  discount_type_id: entry.discount_type_id ?? null,
                  discount_rate_percent: 0,
                  discount_amount: 0,
                  discount_type_code: code,
                  discount_type_name: entry.discount_type_name ?? "",
                  billing_discount_id: existing?.billing_discount_id ?? null,
                });

                switch (code) {
                  case "ITEM_DISC":
                    updatedRow.item_discount_percent = 0;
                    updatedRow.item_discount = 0;
                    break;
                  case "HEAD_DISC":
                    updatedRow.header_discount_percent = 0;
                    updatedRow.header_discount = 0;
                    break;
                  case "ORG_DISC":
                    updatedRow.org_discount_percent = 0;
                    updatedRow.org_discount = 0;
                    break;
                  case "CONSU_DISC":
                    updatedRow.consultant_discount_percent = 0;
                    updatedRow.consultant_discount = 0;
                    break;
                }
                return;
              }

              let calculatedAmount = 0;

              // ✅ FIX: Hamesha `amount` field se distribute karo (exact target amount)
              // percent se sirf amount calculate karo agar amount nahi diya
              const targetAmount =
                amount > 0
                  ? amount
                  : percent > 0
                    ? (deptTotal * percent) / 100
                    : 0;

              if (targetAmount > 0 && deptTotal > 0) {
                if (isLastRow) {
                  // ✅ Last row: bacha hua exact amount dedo
                  calculatedAmount = Number(
                    (targetAmount - (distributedTracker[code] ?? 0)).toFixed(2)
                  );
                } else {
                  // Proportional distribution
                  calculatedAmount = Number(
                    ((lineAmt / deptTotal) * targetAmount).toFixed(2)
                  );
                  // ✅ Tracker update karo
                  distributedTracker[code] = Number(
                    ((distributedTracker[code] ?? 0) + calculatedAmount).toFixed(2)
                  );
                }
              }

              const existing = discountMap.get(code);
              discountMap.set(code, {
                ...(existing ?? {}),
                discount_type_id: entry.discount_type_id ?? null,
                discount_rate_percent: percent,
                discount_amount: calculatedAmount,
                discount_type_code: code,
                discount_type_name: entry.discount_type_name ?? "",
                billing_discount_id: existing?.billing_discount_id ?? null,
              });

              switch (code) {
                case "ITEM_DISC":
                  updatedRow.item_discount_percent = percent;
                  updatedRow.item_discount = calculatedAmount;
                  break;
                case "HEAD_DISC":
                  updatedRow.header_discount_percent = percent;
                  updatedRow.header_discount = calculatedAmount;
                  break;
                case "ORG_DISC":
                  updatedRow.org_discount_percent = percent;
                  updatedRow.org_discount = calculatedAmount;
                  break;
                case "CONSU_DISC":
                  updatedRow.consultant_discount_percent = percent;
                  updatedRow.consultant_discount = calculatedAmount;
                  break;
              }
            });

          const allDiscounts = Array.from(discountMap.values());
          const totalDiscount = allDiscounts.reduce(
            (sum, d) => sum + Number(d.discount_amount || 0),
            0
          );

          updatedRow.final_line_amount = Number((lineAmt - totalDiscount).toFixed(2));
          updatedRow.payable_after_discount = updatedRow.final_line_amount;
          updatedRow.discounts = allDiscounts;

          return updatedRow;
        });

        previewRowDataRef.current = updatedRows;
        return updatedRows;
      });
    },
    []
  );

  const totalsCount = React.useMemo(() => {
    if (!previewRowData.length) return null;
    return previewRowData.reduce(
      (acc, row) => {
        if (!row?.price_list_discount_allowed) {
          return acc;
        }
        acc.item_discount += row.item_discount || 0;
        acc.mou_discount += row.mou_discount || 0;
        acc.header_discount += row.header_discount || 0;
        acc.org_discount += row.org_discount || 0;
        acc.disallowed_discount += row.disallowed || 0;
        acc.payable += row.final_line_amount || 0;
        acc.line_amount += row.billing_amount || 0;
        acc.consultant_discount += row.consultant_discount || 0;
        acc.total_discount +=
          row.item_discount +
          row.mou_discount +
          row.header_discount +
          row.org_discount +
          row.disallowed +
          (row.consultant_discount || 0);
        return acc;
      },
      {
        item_discount: 0,
        mou_discount: 0,
        header_discount: 0,
        org_discount: 0,
        disallowed_discount: 0,
        payable: 0,
        line_amount: 0,
        total_discount: 0,
        consultant_discount: 0,
      }
    );
  }, [previewRowData]);

  const totalDiscountableAmount = React.useMemo(() => {
    return previewRowData.reduce((sum, row) => {

      if (!row?.price_list_discount_allowed) {
        return sum;
      }

      const lineAmount = Number(row.billing_amount ?? 0);
      const totalAppliedDiscount = (tempDiscountType ?? []).reduce(
        (discountSum, discType: any) => {
          const fieldName = discountColumnMap[discType.code]?.field;
          return discountSum + Number(row[fieldName] ?? 0);
        },
        0
      );
      const remainingAmount = lineAmount - totalAppliedDiscount;
      return sum + (remainingAmount > 0 ? remainingAmount : 0);
    }, 0);
  }, [previewRowData, tempDiscountType]);

  const validateDepartmentPayable = (
    changedDeptId: string,
    params: any,
    recalcPreviewRows: (
      allEntries: IDeptEntryRow[],
      changedDeptId?: string
    ) => void
  ): boolean => {

    const deptPreviewRows = previewRowDataRef.current.filter(
      (x) => String(x.department_id) === String(changedDeptId)
    );

    const invalidDeptRow = deptPreviewRows.find(
      (x) => Number(x.final_line_amount ?? 0) < 0
    );

    if (!invalidDeptRow) {
      return true;
    }

    toast.error(
      `${invalidDeptRow.department} department discount cannot exceed payable amount.`
    );

    params.node.setDataValue("discount_rate_percent", 0);
    params.node.setDataValue("discount_amount", 0);
    params.node.setDataValue("discount_rate_percent_display", "");
    params.node.setDataValue("discount_amount_display", "");

    params.api.refreshCells({
      rowNodes: [params.node],
      force: true,
    });

    const resetEntries: IDeptEntryRow[] = [];

    params.api.forEachNode((n: any) => {

      const isCurrentRow = n.id === params.node.id;

      resetEntries.push({
        ...n.data,

        discount_rate_percent: isCurrentRow
          ? 0
          : Number(
            n.data?.discount_rate_percent ??
            n.data?.discount_rate_percent_display ??
            0
          ),

        discount_amount: isCurrentRow
          ? 0
          : Number(
            n.data?.discount_amount ??
            n.data?.discount_amount_display ??
            0
          ),
      });
    });

    recalcPreviewRows(resetEntries, changedDeptId);

    return false;
  };

  const handleDiscountBlur = React.useCallback(
    (val: number, params: any, mode: "percent" | "amount") => {
      const deptBillingAmt = Number(params.data?.billing_amount ?? 0);

      const changedDeptId = String(params.data?.department_id ?? "");

      let percent = 0;
      let amount = 0;

      if (mode === "percent") {
        percent = Number(val ?? 0);
        amount = ((deptBillingAmt * percent) / 100);
      } else {
        amount = Number(val ?? 0);
        percent =
          deptBillingAmt > 0
            ? ((amount / deptBillingAmt) * 100)
            : 0;
      }

      let totalDeptDiscount = 0;
      params.api.forEachNode((n: any) => {
        if (String(n.data?.department_id) === String(params.data?.department_id)) {
          if (n.id === params.node.id) {
            totalDeptDiscount += amount;
          } else {
            totalDeptDiscount += Number(n.data?.discount_amount ?? 0);
          }
        }
      });

      if (totalDeptDiscount > deptBillingAmt) {
        toast.error("Total discount cannot exceed department billing amount.");
        params.node.setDataValue("discount_rate_percent", 0);
        params.node.setDataValue("discount_amount", 0);
        return;
      }

      params.node.setDataValue("discount_rate_percent", percent);
      params.node.setDataValue("discount_amount", amount);


      const percentDisplay = percent.toFixed(2);
      const amountDisplay = amount.toFixed(2);

      params.node.setDataValue("discount_rate_percent_display", percentDisplay);
      params.node.setDataValue("discount_amount_display", amountDisplay);

      params.api.refreshCells({ rowNodes: [params.node], force: true });

      const allEntries: IDeptEntryRow[] = [];
      params.api.forEachNode((n: any) => {
        const isChangedRow =
          String(n.data?.department_id) === String(params.data?.department_id) &&
          n.data?.discount_type_code === params.data?.discount_type_code;

        if (isChangedRow) {
          allEntries.push({
            ...n.data,
            discount_rate_percent: percent,
            discount_amount: amount,
            discount_rate_percent_display: percentDisplay,
            discount_amount_display: amountDisplay,
          });
        } else {
          const nodePercent = Number(n.data?.discount_rate_percent ?? 0);
          const nodeAmount = Number(n.data?.discount_amount ?? 0);
          const displayPercent = Number(n.data?.discount_rate_percent_display ?? 0);
          const displayAmount = Number(n.data?.discount_amount_display ?? 0);

          allEntries.push({
            ...n.data,
            discount_rate_percent: nodePercent > 0 ? nodePercent : displayPercent,
            discount_amount: nodeAmount > 0 ? nodeAmount : displayAmount,
          });
        }
      });

      recalcPreviewRows(allEntries, changedDeptId);

      if (
        !validateDepartmentPayable(
          changedDeptId,
          params,
          recalcPreviewRows
        )
      ) {
        return;
      }

      requestAnimationFrame(() => {

        entryGridRef.current?.api.refreshCells({
          rowNodes: [params.node],
          columns: ["dept_payable"],
          force: false,
        });

      });
    },
    [recalcPreviewRows]
  );

  const [entryColDefs, setEntryColDefs] = React.useState<ColDef[]>(
    [
      {
        headerName: "Sl.",
        field: "serial_no",
        width: 45,
        editable: false,
        spanRows: true,
        cellStyle: { fontWeight: "600", justifyContent: "center" },
      },
      {
        headerName: "Department",
        field: "department_name",
        minWidth: 120,
        maxWidth: 180,
        flex: 1,
        editable: false,
        spanRows: true,
        cellStyle: { fontWeight: "600" },
        filter: "agTextColumnFilter",
        suppressHeaderMenuButton: false,
      },
      {
        headerName: "Billing Amt.",
        headerTooltip: "Billing Amount",
        field: "main_billing_amount",
        width: 90,
        editable: false,
        spanRows: true,
        cellClass: "amount-right",
        headerClass: "ag-right-header",
        valueFormatter: (p: ValueFormatterParams) =>
          `${Number(p.value ?? 0).toFixed(2)}`,
      },
      {
        headerName: "Discountable Amt.",
        headerTooltip: "Discountable Amount",
        field: "billing_amount",
        width: 105,
        editable: false,
        spanRows: true,
        cellClass: "amount-right",
        headerClass: "ag-right-header",
        valueFormatter: (p: ValueFormatterParams) =>
          `${Number(p.value ?? 0).toFixed(2)}`,
      },
      {
        headerName: "Discount Type",
        field: "discount_type_name",
        minWidth: 120,
        maxWidth: 160,
        flex: 1,
        editable: false,
        cellStyle: { fontWeight: "500", color: "#555" },
      },
      {
        headerName: "Disc(%)",
        field: "discount_rate_percent_display",
        width: 60,
        cellEditor: InputAG,
        headerClass: "ag-right-header",
        cellRenderer: (params: ICellRendererParams) => (
          <TextAreaCellRender {...params} />
        ),
        editable: true,
        cellStyle: { padding: 0, textAlign: "right" },
        cellRendererParams: {
          fieldType: enumAGFieldTypes.FLOAT,
          default_value: "discount_rate_percent_display",
          onInputBlur: (val: number, params: any) =>
            handleDiscountBlur(val, params, "percent"),
        },
      },
      {
        headerName: "Discount(₹)",
        field: "discount_amount_display",
        width: 100,
        editable: true,
        cellEditor: InputAG,
        cellRenderer: (params: ICellRendererParams) => (
          <TextAreaCellRender {...params} />
        ),
        cellStyle: { padding: 0, textAlign: "right" },
        headerClass: "ag-right-header",
        cellRendererParams: {
          fieldType: enumAGFieldTypes.FLOAT,
          default_value: "discount_amount_display",
          onInputBlur: (val: number, params: any) =>
            handleDiscountBlur(val, params, "amount"),
        },
      },
      {
        headerName: "Approved By",
        field: "ddl_discount_approved_by",
        width: 200,
        editable: true,
        cellRenderer: (params: ICellRendererParams) =>
          AutoCompleteCellRender(params),
        cellEditor: AutoCompleteAG,
        cellRendererParams: {
          child_option: "employee_option",
          labelSelector: "employee_name",
          valueSelector: "employee_id",
          default_value: "ddl_discount_approved_by",
        },
        cellEditorParams: (_params: ICellEditorParams) => ({
          children: employeeList ?? [],
          labelSelector: "employee_name",
          valueSelector: "employee_id",
          default_value: "ddl_discount_approved_by",
        }),
      },
      {
        headerName: "Notes",
        field: "txt_notes",
        minWidth: 120,
        flex: 1,
        editable: true,
        cellEditor: InputAG,
        cellRenderer: (params: ICellRendererParams<IDeptEntryRow>) => (
          <TextAreaCellRender {...params} />
        ),
        cellStyle: { padding: 0 },
        cellRendererParams: {
          fieldType: enumAGFieldTypes.TEXT,
          default_value: "txt_notes",
        },
      },
      {
        headerName: "Payable(₹)",
        colId: "dept_payable",
        width: 95,
        editable: false,
        spanRows: true,
        cellClass: "amount-right",
        headerClass: "ag-right-header",
        valueGetter: (params: any) => {
          const deptId = String(params.data?.department_id ?? "");
          return previewRowDataRef.current
            .filter((r) => String(r.department_id) === deptId)
            .reduce((sum, r) => sum + Number(r.final_line_amount ?? 0), 0);
        },
        valueFormatter: (p: ValueFormatterParams) =>
          `${Number(p.value ?? 0).toFixed(2)}`,
      },
    ]
  );

  React.useEffect(() => {
    setEntryColDefs((prev) => {
      const temp = [...prev];

      if (temp?.[6]) {
        temp[6].cellEditorParams = {
          children: employeeList ?? [],
          labelSelector: "employee_name",
          valueSelector: "employee_id",
          default_value: "ddl_discount_approved_by",
        };
      }

      return temp;
    });
  }, [employeeList]);

  const dynamicDiscountColumns = React.useMemo<ColDef<BillingRow>[]>(() => {
    return (tempDiscountType ?? [])
      .filter((d) => discountColumnMap[d.code])
      .map((d) => {
        const map = discountColumnMap[d.code];
        return {
          headerName: d.value,
          field: map.field,
          colId: map.field,
          width: 140,
          headerComponent: CustomPreviewHeader,
          headerTooltip: `${d.value}: percent | amount`,
          cellClass: "amount-center",
          cellRenderer: (params: ICellRendererParams<BillingRow>) => {
            const data = params.data as BillingRow;
            if (!data) return null;
            return (
              <DiscountCell
                amount={data[map.field]}
                percent={data[map.percentField]}
              />
            );
          },
        };
      });
  }, [tempDiscountType]);

  const previewColDefs = React.useMemo<ColDef<BillingRow>[]>(
    () => [
      { headerName: "Sl.", width: 40, valueGetter: "node.rowIndex + 1" },
      {
        headerName: "Department",
        field: "department",
        width: 120,
        wrapText: true,
        autoHeight: true,
      },
      {
        headerName: "Item",
        field: "item",
        minWidth: 180,
        wrapText: true,
        autoHeight: true,
      },
      {
        headerName: "Rate",
        field: "rate",
        width: 80,
        cellClass: "amount-right",
        headerClass: "ag-right-header",
        valueFormatter: (p: ValueFormatterParams) =>
          p.value != null ? Number(p.value).toFixed(2) : "0.00",
      },
      { headerName: "UOM", field: "uom", width: 60 },
      { headerName: "Qty", field: "qty", width: 40 },
      {
        headerName: "Line(₹)",
        field: "billing_amount",
        headerComponent: CustomPreviewHeader,
        width: 85,
        cellClass: "amount-right",
        valueFormatter: (p: ValueFormatterParams) =>
          p.value != null ? Number(p.value).toFixed(2) : "0.00",
      },
      ...dynamicDiscountColumns,
      {
        headerName: "Payable(₹)",
        field: "final_line_amount",
        width: 95,
        headerComponent: CustomPreviewHeader,
        valueFormatter: (p: ValueFormatterParams) =>
          `${(p.value ?? 0).toFixed(2)}`,
        cellClass: "amount-right",
        pinned: "right",
      },
    ],
    [dynamicDiscountColumns]
  );

  const validateTotalDiscount = React.useCallback((): boolean => {
    const allPreviewRows: BillingRow[] = [];
    previewGridRef.current?.api.forEachNode((n) => {
      if (n.data) allPreviewRows.push(n.data);
    });

    const deptTotals = new Map<string, { discount: number; billing: number }>();
    allPreviewRows.forEach((row) => {
      const key = String(row.department_id);
      const existing = deptTotals.get(key) ?? { discount: 0, billing: 0 };

      if (!row?.price_list_discount_allowed) {
        return;
      }

      existing.billing += Number(row.billing_amount ?? 0);
      existing.discount +=
        Number(row.item_discount ?? 0) +
        Number(row.mou_discount ?? 0) +
        Number(row.header_discount ?? 0) +
        Number(row.org_discount ?? 0) +
        Number(row.disallowed ?? 0) +
        Number(row.consultant_discount ?? 0);
      deptTotals.set(key, existing);
    });

    let isValid = true;
    deptTotals.forEach((val) => {
      if (val.discount > val.billing) {
        toast.error(
          "Total discount cannot be greater than billing amount for a department."
        );
        isValid = false;
      }
    });
    return isValid;
  }, []);

  const validateApprovedBy = (
    entryRows: IDeptEntryRow[]
  ): boolean => {

    const invalidRows = entryRows.filter((x) => {
      const amt = Number(x.discount_amount ?? x?.discount_amount_display ?? 0);

      return (
        amt > 0 &&
        !x.ddl_discount_approved_by?.employee_id
      );
    });

    if (invalidRows.length > 0) {

      const messages = invalidRows.map(
        (x) =>
          `${x.department_name} - ${x.discount_type_name}`
      );

      toast.error(
        `Approved By is mandatory for:\n${messages.join("\n")}`
      );

      return false;
    }

    return true;
  };

  const onHandleSubmitClick = React.useCallback(async () => {
    try {
      const entryRows: IDeptEntryRow[] = [];
      entryGridRef.current?.api.stopEditing();
      entryGridRef.current?.api.forEachNode((n) => {
        if (n.data) entryRows.push({ ...n.data });
      });

      const allPreviewRows: BillingRow[] = [];
      previewGridRef.current?.api.forEachNode((n) => {
        if (n.data) allPreviewRows.push(n.data);
      });

      const discountLookup: Record<string, Record<string, number | null>> = {};
      (rawData ?? []).forEach((row: any) => {
        discountLookup[row.ref_id] = {};
        (row.item_discount_list ?? []).forEach((disc: any) => {
          discountLookup[row.ref_id][disc.code] = disc.billing_discount_id ?? null;
        });
      });

      console.log('entryRows-', entryRows);


      if (!validateTotalDiscount()) return;
      if (!validateApprovedBy(entryRows)) return;

      setSegmentProps((p) => ({ ...p, isLoading: true }));

      const finalRows: IOverallDiscountRes[] = allPreviewRows.map((row) => {
        let rowTotalPercent = 0;
        let rowTotalAmount = 0;

        const deptEntries = entryRows.filter(
          (e) => String(e.department_id) === String(row.department_id)
        );

        const updatedDiscounts = (row.discounts || [])
          .filter((d: any) => Number(d.discount_rate_percent) > 0)
          .map((d: any) => {
            const billingId =
              discountLookup[row.ref_id]?.[d.discount_type_code] ?? null;
            rowTotalPercent += Number(d.discount_rate_percent ?? 0);
            rowTotalAmount += Number(d.discount_amount ?? 0);

            const headerDetails = deptEntries.find(
              (x) => x.discount_type_code === d.discount_type_code
            );

            return {
              id: d.discount_type_id,
              code: d.discount_type_code,
              value: d.discount_type_name,
              discount_percent: d.discount_rate_percent,
              discount_amount: d.discount_amount,
              billing_discount_id: billingId,
              ddl_discount_approved_by: headerDetails?.ddl_discount_approved_by,
              ddl_given_by_user_id: headerDetails?.ddl_given_by_user_id,
              txt_notes: headerDetails?.txt_notes,
              isVerfied: true,
            };
          });

        return {
          ref_id: row.ref_id,
          discount_precentage: rowTotalPercent,
          discount_amount: rowTotalAmount,
          discounts: updatedDiscounts as IItemDiscountRow[],
        };
      });

      setOverallDiscountList(finalRows);
      onClose(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSegmentProps((p) => ({ ...p, isLoading: false }));
    }
  }, [
    rawData,
    onClose,
    validateTotalDiscount,
    validateApprovedBy,
  ]);

  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1
    ) => {
      if ((vPatientData as IPatientRegDetailsTem1)?.patient_id > 0) {
        setPatientDetail(vPatientData as IPatientRegDetailsTem1);
      } else {
        setPatientDetail(patientTempDetail);
      }
    },
    [patientTempDetail]
  );

  const agGridCellSx = {
    "& .ag-header-cell": {
      paddingLeft: "4px !important",
      paddingRight: "4px !important",
    },
    "& .ag-root-wrapper": {
      border: "none !important",
    },
    "& .ag-cell": {
      borderRight: "1px solid #c7c7c7 !important",
      borderBottom: "1px solid #c7c7c7 !important",
      borderTop: "none !important",
      borderLeft: "none !important",
      boxSizing: "border-box",
      whiteSpace: "normal !important",
      lineHeight: "1.3",
      paddingTop: "4px",
      paddingBottom: "4px",
      display: "flex",
      alignItems: "center",
    },
    "& .ag-cell.amount-right": {
      justifyContent: "flex-end !important",
      textAlign: "right !important",
    },
    "& .ag-cell.amount-center": {
      justifyContent: "center !important",
      textAlign: "center !important",
    },
    "& .ag-row:first-of-type .ag-cell": {
      borderTop: "1px solid #c7c7c7 !important",
    },
    "& .ag-cell:first-of-type": {
      borderLeft: "1px solid #c7c7c7 !important",
    },
  };

  return (
    <Modal open sx={{
      '& .ToolBarContainer': {
        borderRadius: '10px 10px 0 0'
      }
    }}>
      <ModalDialog
        sx={{ ...mobileModelCSS, padding: 1, margin: 0, overflow: "hidden" }}
      >


        <LayoutSet1
          title={"Department Wise Discount"}
          toolbarSx={{ flex: 1 }}
          sx={{
            borderRadius: "16px",
            margin: 0,
            boxShadow: "none",
            borderColor: "divider",
          }}

          toolbar={
            <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>

              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "warning.600",
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                Discountable Amount : ₹
                {Number(totalDiscountableAmount ?? 0).toFixed(2)}
              </Typography>

              <ModalClose
                onClick={() => onClose()}
                sx={{
                  position: "static",
                  transform: "none",
                  ml: 1,
                }}
              />

            </Stack>
          }
        >

          <DialogContent
            sx={{
              width: { xs: "100vw", md: "85vw" },
              overflowY: "scroll",
              overflowX: "hidden",

              paddingBottom: 1,
              "& .ag-right-header .ag-header-cell-label": {
                justifyContent: "flex-end !important",
                paddingRight: '2px'
              },

              "& .ag-right-header .ag-header-cell-text": {
                textAlign: "right !important",
                width: "100%",
                paddingRight: '2px'
              },
            }}
          >
            <Grid container spacing={1} sx={{ ...containerSpacing2CSS }}>
              <Grid xs={12}>
                <LayoutSet2
                  title={patientDetail?.patient_name}
                  subtitle={
                    <React.Fragment>
                      {billdetails?.bill_type !== "" ? (
                        <Typography>
                          <Tooltip arrow title="UHID">
                            <span>{patientDetail?.ssn ?? ""}</span>
                          </Tooltip>
                          {billdetails?.billing_date ? " | " : ""}
                          {billdetails?.billing_date ? (
                            <Tooltip arrow title="Bill Date Time">
                              <span>{billdetails?.billing_date}</span>
                            </Tooltip>
                          ) : null}
                          {bill_type ? " | " : ""}
                          {bill_type ? (
                            <Tooltip arrow title="Bill Type">
                              <span>
                                {bill_type === "IPD"
                                  ? "IPD"
                                  : bill_type === "OPD"
                                    ? "OPD"
                                    : bill_type === "Casulity"
                                      ? "Casulity"
                                      : bill_type === "Equipment"
                                        ? "Equipment"
                                        : ""}
                              </span>
                            </Tooltip>
                          ) : null}
                          {(bill_type === "IPD"
                            ? patientDetail?.admission_number
                            : billing_num)
                            ? " | "
                            : ""}
                          {(bill_type === "IPD"
                            ? patientDetail?.admission_number
                            : billing_num) ? (
                            <Tooltip
                              arrow
                              title={
                                bill_type === "IPD"
                                  ? "Temp Bill No"
                                  : bill_type === "OPD"
                                    ? "OPD Bill No"
                                    : bill_type === "Casulity"
                                      ? "Casualty No"
                                      : bill_type === "Equipment"
                                        ? "Equipment No"
                                        : ""
                              }
                            >
                              <span>
                                {bill_type === "IPD"
                                  ? patientDetail?.admission_number
                                  : bill_type === "OPD"
                                    ? billing_num
                                    : bill_type === "Casulity"
                                      ? billing_num
                                      : bill_type === "Equipment"
                                        ? billing_num
                                        : ""}
                              </span>
                            </Tooltip>
                          ) : null}
                        </Typography>
                      ) : (
                        ""
                      )}
                    </React.Fragment>
                  }
                  widgetIcon={
                    bill_type === "IPD" ||
                      bill_type === "OPD" ||
                      bill_type === "Casulity" ? (
                      patientDetail?.gender === "Male" ? (
                        <SVG_Male_Icon fontColor="#077263" />
                      ) : patientDetail?.gender === "Female" ? (
                        <SVG_Female_Icon fontColor="#077263" />
                      ) : (
                        <Image
                          width={20}
                          height={20}
                          alt="Patient"
                          src="/images/patient_img.svg"
                        />
                      )
                    ) : bill_type === "Equipment" ? (
                      <SVG_Equipment_Icon fontColor="#077263" />
                    ) : (
                      <Image
                        width={20}
                        height={20}
                        alt="Patient"
                        src="/images/patient_img.svg"
                      />
                    )
                  }
                >
                  <Fds_patient_registration_details_segment2
                    BillingHeaderId={Number(billingHeaderId)}
                    handleGetpatientDetail={handleGetpatientDetail}
                    p_details={
                      billingHeaderId > 0 ? undefined : patientTempDetail
                    }
                  />
                </LayoutSet2>
              </Grid>

              <Grid xs={12}>
                <Box
                  className="ag-theme-balham"
                  sx={{
                    width: "100%",
                    ...agGridCellSx,
                    "& .ag-cell[col-id='discount_rate_percent_display'] .MuiInput-input, \
& .ag-cell[col-id='discount_amount_display'] .MuiInput-input": {
                      textAlign: "right !important",
                    },

                  }}
                >
                  <AgGridReact<IDeptEntryRow>
                    ref={entryGridRef}
                    rowData={entryRowData?.filter((x) => Number(x.billing_amount ?? 0) > 0) ?? []}
                    loading={discountTypesLoading}
                    columnDefs={entryColDefs as ColDef<IDeptEntryRow>[]}
                    singleClickEdit={true}
                    enableCellSpan={true}
                    gridOptions={{ theme: agGridThemeAT }}
                    defaultColDef={{
                      sortable: false, resizable: true,
                    }}
                    domLayout="autoHeight"
                    getRowId={(p) =>
                      `${p.data.department_id}_${p.data.discount_type_code}`
                    }
                    context={{ deptBillingTotals }}
                    columnMenu="legacy"

                  />
                </Box>
              </Grid>

              <Grid xs={12}>
                <Divider />
              </Grid>

              <Grid xs={12}>
                <LayoutSet2 title="Preview" subtitle="" expanded={true}>
                  <Box
                    className="ag-theme-balham"
                    sx={{
                      width: "100%",
                      ...agGridCellSx,

                    }}
                  >
                    <AgGridReact<BillingRow>
                      ref={previewGridRef}
                      rowData={previewRowData}
                      columnDefs={previewColDefs as ColDef<BillingRow>[]}
                      domLayout="autoHeight"
                      gridOptions={{ theme: agGridThemeAT }}
                      defaultColDef={{ sortable: false, resizable: false }}
                      context={{ totalsCount }}
                    />
                  </Box>
                </LayoutSet2>
              </Grid>
            </Grid>
          </DialogContent>

          <Stack direction={'row'} sx={{ justifyContent: "center" }} spacing={3}>
            <Button
              variant="outlined"
              color="danger"
              onClick={() => onClose()}
              sx={{ minWidth: "100px" }}
            >
              Close
            </Button>

            <Button
              variant="solid"
              color="primary"
              sx={{ minWidth: "100px" }}
              onClick={onHandleSubmitClick}
              loading={segmentProps.isLoading}
            >
              Submit
            </Button>

          </Stack>

        </LayoutSet1>



      </ModalDialog>
    </Modal>
  );
};

Bms_billing_department_wise_discount.displayName =
  "Bms_billing_department_wise_discount";
export default React.memo(Bms_billing_department_wise_discount);

