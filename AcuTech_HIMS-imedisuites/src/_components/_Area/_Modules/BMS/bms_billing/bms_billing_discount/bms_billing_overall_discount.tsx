import React from "react";
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Button,
  Modal,
  ModalDialog,
  ModalClose,
  Grid,
  Box,
  Tooltip,
  Typography,
  Stack,
} from "@mui/joy";
import {
  SVG_Equipment_Icon,
  SVG_Female_Icon,
  SVG_Male_Icon,
  SVG_Requisition_Icon,
} from "../../../../_Svgs/CustomSvg";
import {
  CSSDialogTitle,
  mobileModelCSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import {
  ColDef,
  ICellEditorParams,
  ICellRendererParams,
  IHeaderParams,
  ValueFormatterParams,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IPatientResult } from "@acutech_lib/PatientSearchRF";
import { GetEmployeesEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IBillDtails, IItemDiscountRow, IOverallDiscountData, IOverallDiscountRes } from "../Ibms_billing";
import { GetAllUsersEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { toast } from "react-toastify";
import useSession from "../../../../../../_authentication/useSession";
import { ValidateUserEP } from "@acutech_WEP/Auth/SYM/sym_loginWEB/sym_loginWEB";
import { useBillingNavigatorStore } from "../context/BillingNavigatorZustand";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import LayoutSet2 from "../../../../../_Layouts/LayoutSet2";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import Image from "next/image";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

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
  "& .ag-row:first-of-type .ag-cell": {
    borderTop: "1px solid #c7c7c7 !important",
  },
  "& .ag-cell:first-of-type": {
    borderLeft: "1px solid #c7c7c7 !important",
  },
};

interface BillingRow {
  ref_id: string;
  department: string;
  item: string;
  rate: number;
  uom: string;
  qty: number;
  billing_amount: number;
  item_discount: number;
  mou_discount: number;
  disallowed: number;
  header_discount: number;
  org_discount: number;
  item_discount_percent: number;
  mou_discount_percent: number;
  disallowed_percent: number;
  header_discount_percent: number;
  org_discount_percent: number;
  payable_after_discount: number;
  final_line_amount: number;
  consultant_discount: number;
  consultant_discount_percent: number;
  discounts: any[];
  price_list_discount_allowed?: boolean;
  [key: string]: any;
}

interface IDiscountEntryRow {
  billing_discount_header_id?: string | number | null;
  discount_type_id?: string | number | null;
  discount_rate_percent?: number | null | string;
  discount_amount?: number | null | string;
  discount_type_code?: string;
  discount_type_name?: string;
  billing_discount_id?: string | number | null;
  ddl_discount_approved_by?: any | null; // employee object
  txt_notes?: string;
  ddl_given_by_user_id?: number | null;
  txt_password?: string;
  discount_rate_percent_display?: string;
  discount_amount_display?: string;
}

const discountColumnMap: Record<string, { field: string; percentField: string }> = {
  ITEM_DISC: { field: "item_discount", percentField: "item_discount_percent" },
  MOU_DISC: { field: "mou_discount", percentField: "mou_discount_percent" },
  DIS_DISC: { field: "disallowed", percentField: "disallowed_percent" },
  HEAD_DISC: { field: "header_discount", percentField: "header_discount_percent" },
  ORG_DISC: { field: "org_discount", percentField: "org_discount_percent" },
  CONSU_DISC: {
    field: "consultant_discount",
    percentField: "consultant_discount_percent",
  },
};

const CustomHeader = React.memo((props: IHeaderParams) => {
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
CustomHeader.displayName = "CustomHeader";

const DiscountCell = ({
  amount,
  percent,
}: {
  amount: number;
  percent: number;
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "2px",
    }}
  >
    <span
      style={{
        color: "orange",
        minWidth: "39px",
      }}
    >
      {Number(percent ?? 0).toFixed(2)}%
    </span>

    <span style={{ color: "gray" }}>|</span>

    <span style={{ color: "green" }}>
      {Number(amount ?? 0).toFixed(2)} ₹
    </span>
  </div>
);

interface IProps {
  onClose: (isApply?: boolean) => void;
  rawData: IOverallDiscountData[] | [];
  billdetails: IBillDtails;
  patientTempDetail: IPatientRegDetailsTem1;
}

const Bms_billing_overall_discount = ({ onClose, patientTempDetail, rawData, billdetails }: IProps) => {
  const { session } = useSession();
  const setOverallDiscountList = useBillingNavigatorStore(state => state.setOverallDiscountList);

  const discountGridRef = React.useRef<AgGridReact<IDiscountEntryRow>>(null);
  const previewGridRef = React.useRef<AgGridReact<BillingRow>>(null);

  const [segmentProps, setSegmentProps] = React.useState({ isLoading: false });
  const [patientDetail, setPatientDetail] = React.useState<IPatientRegDetailsTem1>();

  const { data: tempDiscountType, isLoading: discountTypesLoading } = useQuery<IDiscountEntryRow[]>({
    queryKey: ["CustomerTypeKey"],
    queryFn: async () => {
      const res = await GetCommonValueEP("ALL_DISCOUNT_TYPE", true, 5, 1);
      return res?.data ?? [];
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "bms_billing_item_discount"],
    queryFn: async () => {
      const res = await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "",
        0,
        "",
        "DISCOUNT_EMPLOYEES",
        true,
        5,
        1
      );

      return res?.data;
    },
  });

  const billingHeaderId = React.useMemo(() => {
    return billdetails?.billing_header_id ?? 0
  }, [billdetails])

  const bill_type = React.useMemo(() => {
    return billdetails?.bill_type
  }, [billdetails])

  const billing_num = React.useMemo(() => {
    return billdetails?.billing_number
  }, [billdetails])

  const [discountEntryRows, setDiscountEntryRows] = React.useState<IDiscountEntryRow[]>([]);

  const defaultDiscountRows = React.useMemo<IDiscountEntryRow[]>(() => {
    if (!tempDiscountType || tempDiscountType.length === 0) return [];

    return (tempDiscountType as any[]).map((item) => {

      let discount_amount: number | null = null;
      let discount_rate_percent: number | null = null;

      if (item.code === "MOU_DISC") {

        const mouDisc = (rawData ?? [])
          .flatMap((x: any) => x.item_discount_list ?? [])
          .find((d: any) => d.code === "MOU_DISC");

        discount_amount = Number(mouDisc?.discount_amount ?? 0);
        discount_rate_percent = Number(mouDisc?.discount_percent ?? 0);
      }

      return {
        billing_discount_header_id: null,
        discount_type_id: item.id,
        discount_rate_percent,
        discount_amount,
        discount_type_code: item.code,
        discount_type_name: item.value,
        billing_discount_id: null,
        ddl_discount_approved_by: null,
        txt_notes: "",
        ddl_given_by_user_id: session?.user_id ?? null,
        txt_password: "",
      };
    });
  }, [tempDiscountType, session?.user_id, rawData]);

  React.useEffect(() => {


    setDiscountEntryRows(defaultDiscountRows);
  }, [defaultDiscountRows]);

  const mapRawToBillingRows = React.useMemo<BillingRow[]>(() => {
    return (rawData ?? []).map((item) => {
      const discountList = item?.item_discount_list ?? [];
      const row: BillingRow = {
        ref_id: item?.ref_id,
        department: item?.department ?? "",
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
        payable_after_discount: 0,
        final_line_amount: 0,
        consultant_discount: 0,
        consultant_discount_percent: 0,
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

      const total = row.item_discount + row.mou_discount + row.disallowed + row.header_discount + row.org_discount + (row.consultant_discount ?? 0);
      row.final_line_amount = row.billing_amount - total;
      row.payable_after_discount = row.final_line_amount;
      return row;
    });
  }, [rawData]);

  const [previewRowData, setPreviewRowData] = React.useState<BillingRow[]>([]);

  React.useEffect(() => {
    setPreviewRowData(mapRawToBillingRows);
  }, []);

  React.useEffect(() => {
    setDiscountColDefs((prev) => {
      const temp = [...prev];

      if (temp?.[3]) {
        temp[3].cellEditorParams = {
          children: employeeList ?? [],
          labelSelector: "employee_name",
          valueSelector: "employee_id",
          default_value: "ddl_discount_approved_by",
        };
      }

      return temp;
    });
  }, [employeeList]);

  const totalBillingAmount = React.useMemo(() => {

    return previewRowData.reduce((sum, row: any) => {

      const isAllowed =
        row?.price_list_discount_allowed === true;

      if (!isAllowed) {
        return sum;
      }

      return sum + Number(
        row.billing_amount ?? (row.qty * row.rate)
      );

    }, 0);

  }, [previewRowData]);

  const recalcPreviewRows = React.useCallback(
    (entries: IDiscountEntryRow[]) => {

      setPreviewRowData((prev) => {

        let updatedRows = [...prev];

        entries.forEach((entry) => {


          const code = entry.discount_type_code as string;

          if (code === "MOU_DISC" || code === "DIS_DISC") {
            return;
          }

          const percent = Number(entry.discount_rate_percent ?? 0);
          const amount = Number(entry.discount_amount ?? 0);

          let totalDistributed = 0;

          updatedRows = updatedRows.map((row, index) => {

            const updatedRow = { ...row };

            const isAllowed = updatedRow?.price_list_discount_allowed === true

            if (!isAllowed) {

              return {
                ...updatedRow,
                final_line_amount:
                  Number(updatedRow.billing_amount ?? 0),

                payable_after_discount:
                  Number(updatedRow.billing_amount ?? 0),
              };
            }

            const lineAmt = Number(
              updatedRow.billing_amount ??
              (updatedRow.qty * updatedRow.rate)
            );

            const discountMap = new Map<string, any>();

            (updatedRow.discounts || []).forEach((d: any) => {
              discountMap.set(d.discount_type_code, { ...d });
            });

            const existingDiscount = discountMap.get(code);

            let calculatedAmount = 0;

            const allowedRows = updatedRows.filter((x: any) => x?.price_list_discount_allowed === true);

            const lastAllowedRow = allowedRows[allowedRows.length - 1];

            const isLastRow = lastAllowedRow?.ref_id === updatedRow?.ref_id;

            if (percent > 0) {

              calculatedAmount =
                (lineAmt * percent) / 100;
            }

            // AMOUNT DISTRIBUTION
            else if (amount > 0 && totalBillingAmount > 0) {

              if (isLastRow) {

                // LAST ROW ADJUSTMENT
                calculatedAmount =
                  amount - totalDistributed;

              } else {

                calculatedAmount =
                  (lineAmt / totalBillingAmount) * amount;

                totalDistributed += calculatedAmount;
              }
            }

            const updatedDiscount = {
              ...(existingDiscount ?? {}),
              discount_type_id: entry.discount_type_id ?? null,
              discount_rate_percent: percent,
              discount_amount: calculatedAmount,
              discount_type_code: code,
              discount_type_name:
                entry.discount_type_name ?? "",
              billing_discount_id:
                existingDiscount?.billing_discount_id ?? null,
            };

            discountMap.set(code, updatedDiscount);

            switch (code) {

              case "ITEM_DISC":
                updatedRow.item_discount_percent = percent;
                updatedRow.item_discount = calculatedAmount;
                break;

              case "MOU_DISC":
                updatedRow.mou_discount_percent = percent;
                updatedRow.mou_discount = calculatedAmount;
                break;

              case "HEAD_DISC":
                updatedRow.header_discount_percent = percent;
                updatedRow.header_discount = calculatedAmount;
                break;

              case "ORG_DISC":
                updatedRow.org_discount_percent = percent;
                updatedRow.org_discount = calculatedAmount;
                break;

              case "DIS_DISC":
                updatedRow.disallowed_percent = percent;
                updatedRow.disallowed = calculatedAmount;
                break;

              case "CONSU_DISC":
                updatedRow.consultant_discount_percent = percent;
                updatedRow.consultant_discount = calculatedAmount;
                break;
            }

            const allDiscounts =
              Array.from(discountMap.values());

            const totalDiscount =
              allDiscounts.reduce(
                (sum, d) =>
                  sum + Number(d.discount_amount || 0),
                0
              );

            updatedRow.final_line_amount =
              lineAmt - totalDiscount;

            updatedRow.payable_after_discount =
              updatedRow.final_line_amount;

            updatedRow.discounts = allDiscounts;

            return updatedRow;
          });
        });

        return updatedRows;
      });
    },
    [totalBillingAmount]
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
        acc.total_discount += (row.item_discount + row.mou_discount + row.header_discount + row.org_discount + row.disallowed + (row.consultant_discount || 0));
        return acc;
      },
      { item_discount: 0, mou_discount: 0, header_discount: 0, org_discount: 0, disallowed_discount: 0, payable: 0, line_amount: 0, total_discount: 0, consultant_discount: 0, }
    );
  }, [previewRowData]);

  const [discountColDefs, setDiscountColDefs] = React.useState<
    ColDef<IDiscountEntryRow>[]
  >([
    {
      headerName: "Discount Type",
      field: "discount_type_name",
      minWidth: 140,
      maxWidth: 200,
      flex: 1,
      editable: false,
      cellStyle: { fontWeight: "600" },
    },
    {
      headerName: "Disc(%)",
      headerClass: "ag-right-header",
      headerTooltip: "Discount Percentage",
      field: "discount_rate_percent_display",
      width: 65,
      cellEditor: InputAG,

      cellRenderer: (params: ICellRendererParams) => {
        const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
          params.data?.discount_type_code ?? ""
        );
        if (isDisabled) return params.value ?? "";
        return <TextAreaCellRender {...params} />;
      },
      editable: (params) =>
        !["MOU_DISC", "DIS_DISC"].includes(params.data?.discount_type_code ?? ""),
      cellStyle: { padding: 0, textAlign: "right" },
      cellRendererParams: {
        fieldType: enumAGFieldTypes.FLOAT,
        default_value: "discount_rate_percent_display",
        onInputBlur: (val: number, params: any) => {

          debugger;
          const percent = Number(val ?? 0);
          const totalBillingAmount = Number(params.context?.totalBillingAmount ?? 0);
          const amount = ((totalBillingAmount * percent) / 100);

          let totalDiscount = 0;

          params.api.forEachNode((n: any) => {
            if (n.id === params.node.id) {
              totalDiscount += amount;
            } else {
              totalDiscount += Number(n.data?.discount_amount ?? 0);
            }
          });

          if (totalDiscount > totalBillingAmount) {
            toast.error("Total discount cannot be greater than payable amount.");

            params.node.setDataValue("discount_rate_percent", 0);
            params.node.setDataValue("discount_amount", 0);
            return;
          }

          params.node.setDataValue("discount_rate_percent", percent);
          params.node.setDataValue("discount_amount", amount);

          params.node.setDataValue(
            "discount_rate_percent_display",
            percent.toFixed(2)
          );

          params.node.setDataValue(
            "discount_amount_display",
            amount.toFixed(2)
          );

          let rows: IDiscountEntryRow[] = [];

          // params.api.forEachNode((n: any) =>
          //   rows.push({ ...n.data })
          // );
          requestAnimationFrame(() => {

            params.api.refreshCells({
              rowNodes: [params.node],
              force: true,
            });

          });


          const discPercentDisplay = percent?.toFixed(2) ?? "0.00";
          const discAmountDisplay = amount?.toFixed(2) ?? "0.00";

          rows = [
            {
              ...params.node.data,
              discount_rate_percent: percent,
              discount_amount: amount,
              discount_rate_percent_display: discPercentDisplay,
              discount_amount_display: discAmountDisplay,
            },
          ]


          recalcPreviewRows(rows);
        },
      },
    },
    {
      headerName: "Discount(₹)",
      headerClass: "ag-right-header",
      headerTooltip: "Discount Amount",
      field: "discount_amount_display",
      width: 100,
      editable: (params) =>
        !["MOU_DISC", "DIS_DISC"].includes(params.data?.discount_type_code ?? ""),
      cellEditor: InputAG,
      cellRenderer: (params: ICellRendererParams) => {
        const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
          params.data?.discount_type_code ?? ""
        );
        if (isDisabled) return params.value ?? "";
        return <TextAreaCellRender {...params} />;
      },
      cellStyle: { padding: 0, textAlign: "right" },
      cellRendererParams: {
        fieldType: enumAGFieldTypes.FLOAT,
        default_value: "discount_amount_display",
        onInputBlur: (val: number, params: any) => {
          const amount = Number(val ?? 0);
          const totalBillingAmount = Number(params.context?.totalBillingAmount ?? 0);
          debugger;

          let totalDiscount = 0;

          params.api.forEachNode((n: any) => {
            if (n.id === params.node.id) {
              totalDiscount += amount;
            } else {
              totalDiscount += Number(n.data?.discount_amount ?? 0);
            }
          });

          if (totalDiscount > totalBillingAmount) {
            toast.error("Total discount cannot be greater than payable amount.");

            params.node.setDataValue("discount_amount", 0);
            params.node.setDataValue("discount_rate_percent", 0);
            return;
          }

          const percent = totalBillingAmount > 0 ? ((amount / totalBillingAmount) * 100) : 0;

          params.node.setDataValue("discount_amount", amount);
          params.node.setDataValue("discount_rate_percent", percent);

          params.node.setDataValue(
            "discount_rate_percent_display",
            percent.toFixed(2)
          );

          params.node.setDataValue(
            "discount_amount_display",
            amount.toFixed(2)
          );

          requestAnimationFrame(() => {

            params.api.refreshCells({
              rowNodes: [params.node],
              force: true,
            });

          });


          let rows: IDiscountEntryRow[] = [];

          const discPercentDisplay = percent?.toFixed(2) ?? "0.00";
          const discAmountDisplay = amount?.toFixed(2) ?? "0.00";

          rows = [
            {
              ...params.node.data,
              discount_rate_percent: percent,
              discount_amount: amount,
              discount_rate_percent_display: discPercentDisplay,
              discount_amount_display: discAmountDisplay,
            }]

          recalcPreviewRows(rows);
        },
      },
    },
    {
      headerName: "Approved By",
      field: "ddl_discount_approved_by",
      width: 300,
      editable: (params) => params.data?.discount_type_code !== "MOU_DISC",
      cellRenderer: (params: ICellRendererParams) => {
        if (params.data?.discount_type_code === "MOU_DISC") return "";
        return AutoCompleteCellRender(params);
      },
      cellEditor: AutoCompleteAG,
      cellRendererParams: {
        child_option: "employee_option",
        labelSelector: "employee_name",
        valueSelector: "employee_id",
        default_value: "ddl_discount_approved_by",
      },
      cellEditorParams: (params: ICellEditorParams) => {
        return {
          children: employeeList ?? [],
          labelSelector: "employee_name",
          valueSelector: "employee_id",
          default_value: "ddl_discount_approved_by",
        };
      },
    },
    {
      headerName: "Notes",
      field: "txt_notes",
      minWidth: 140,
      flex: 1,
      editable: true,
      cellEditor: InputAG,
      cellRenderer: (params: ICellRendererParams<IDiscountEntryRow>) => (
        <TextAreaCellRender {...params} />
      ),
      cellStyle: { padding: 0 },
      cellRendererParams: {
        fieldType: enumAGFieldTypes.TEXT,
        default_value: "txt_notes",
      },
    },
  ]);

  React.useEffect(() => {
    setDiscountColDefs((prev) => {
      prev[3].cellEditorParams.children = employeeList ?? [];
      return prev;
    });
  }, [employeeList]);


  const dynamicDiscountColumns = React.useMemo<ColDef<BillingRow>[]>(() => {
    return discountEntryRows
      .filter((d) => discountColumnMap[d.discount_type_code as string])
      .map((d) => {
        const map = discountColumnMap[d.discount_type_code as string];

        const width = 130;

        return {
          headerName: d.discount_type_name,
          field: map.field,
          colId: map.field,
          width: width,
          headerComponent: CustomHeader,
          cellClass: "amount-center",
          headerTooltip: `${d.discount_type_name}: percent | amount`,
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
  }, [discountEntryRows]);

  const previewColDefs = React.useMemo<ColDef<BillingRow>[]>(() => [
    { headerName: "Sl.", width: 40, valueGetter: "node.rowIndex + 1" },
    { headerName: "Department", field: "department", width: 120, wrapText: true, autoHeight: true },
    { headerName: "Item", field: "item", minWidth: 180, wrapText: true, autoHeight: true },
    {
      headerName: "Rate", field: "rate", width: 80, cellClass: "amount-right", headerClass: "ag-right-header",
      valueFormatter: (p: ValueFormatterParams) => p.value != null ? Number(p.value).toFixed(2) : "0.00",
    },
    { headerName: "UOM", field: "uom", width: 60 },
    { headerName: "Qty", field: "qty", width: 40 },
    {
      headerName: "Line(₹)", field: "billing_amount", headerComponent: CustomHeader, width: 85,
      cellClass: "amount-right",
      valueFormatter: (p: ValueFormatterParams) => p.value != null ? Number(p.value).toFixed(2) : "0.00",
    },
    ...dynamicDiscountColumns,
    {
      headerName: "Payable(₹)",
      field: "final_line_amount",
      width: 95,
      headerComponent: CustomHeader,
      valueFormatter: (p: ValueFormatterParams) => `${(p.value ?? 0).toFixed(2)}`,
      cellClass: "amount-right",
      pinned: "right",
    },
  ], [dynamicDiscountColumns]);

  const getDiscountGridRows = (): IDiscountEntryRow[] => {
    const rows: IDiscountEntryRow[] = [];
    discountGridRef.current?.api.forEachNode((n) => rows.push({ ...n.data }));
    return rows;
  };


  const validateTotalDiscount = React.useCallback((): boolean => {

    const allPreviewRows: BillingRow[] = [];

    previewGridRef.current?.api.forEachNode((n) => {
      if (n.data) {
        allPreviewRows.push(n.data);
      }
    });

    const totalDiscountAmount = allPreviewRows.reduce(
      (sum, row) => {

        if (!row?.price_list_discount_allowed) {
          return sum;
        }

        return (
          sum +
          Number(row.item_discount ?? 0) +
          Number(row.mou_discount ?? 0) +
          Number(row.header_discount ?? 0) +
          Number(row.org_discount ?? 0) +
          Number(row.disallowed ?? 0) +
          Number(row.consultant_discount ?? 0)
        );

      },
      0
    );

    const totalPayableAmount = allPreviewRows.reduce(
      (sum, row) => {

        if (!row?.price_list_discount_allowed) {
          return sum;
        }
        return sum + Number(row.billing_amount ?? 0);
      },
      0
    );

    if (totalDiscountAmount > totalPayableAmount) {

      toast.error(
        "Total discount cannot be greater than payable amount."
      );

      return false;
    }

    return true;

  }, []);

  const validateDiscountApprovedBy = React.useCallback(
    (rows: IDiscountEntryRow[]): boolean => {

      const invalidRow = rows.find((x) => {

        const amt = Number(x.discount_amount ?? x?.discount_amount_display ?? 0);

        if (x.discount_type_code === "MOU_DISC") {
          return false;
        }

        return amt > 0 && !x.ddl_discount_approved_by?.employee_id;
      });

      if (invalidRow) {

        toast.error(
          "Please select 'Approved By' for all discounts where the amount is greater than 0."
        );

        return false;
      }

      return true;

    },
    []
  );

  const onHandleSubmitClick = React.useCallback(async () => {
    try {
      const entryRows = getDiscountGridRows();
      discountGridRef.current?.api.stopEditing();
      const allPreviewRows: BillingRow[] = [];
      previewGridRef.current?.api.forEachNode((n) => { if (n.data) allPreviewRows.push(n.data); });

      const discountLookup: Record<string, Record<string, number | null>> = {};
      (rawData ?? []).forEach((row: any) => {
        discountLookup[row.ref_id] = {};
        (row.item_discount_list ?? []).forEach((disc: any) => {
          discountLookup[row.ref_id][disc.code] = disc.billing_discount_id ?? null;
        });
      });

      if (!validateTotalDiscount()) {
        return;
      }


      if (!validateDiscountApprovedBy(entryRows)) {
        return;
      }

      setSegmentProps((p) => ({ ...p, isLoading: true }));

      const finalRows: IOverallDiscountRes[] = allPreviewRows.map((row) => {
        let rowTotalPercent = 0;
        let rowTotalAmount = 0;

        const updatedDiscounts = (row.discounts || [])
          .filter((d: any) => Number(d.discount_rate_percent) > 0)
          .map((d: any) => {
            const billingId = discountLookup[row.ref_id]?.[d.discount_type_code] ?? null;
            rowTotalPercent += Number(d.discount_rate_percent ?? 0);
            rowTotalAmount += Number(d.discount_amount ?? 0);

            const headerDetails = entryRows.find((x) => x.discount_type_code === d.discount_type_code);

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

      console.log('defaultDiscount--ddd--', finalRows);


      setOverallDiscountList && setOverallDiscountList(finalRows);
      onClose(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSegmentProps((p) => ({ ...p, isLoading: false }));
    }
  }, [rawData, setOverallDiscountList, onClose]);



  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1
    ) => {
      if (vPatientData?.patient_id > 0) {
        setPatientDetail(vPatientData as IPatientRegDetailsTem1);
      } else {
        setPatientDetail(patientTempDetail);
      }
    },
    []
  );

  const totalDiscountableAmount = React.useMemo(() => {

    return previewRowData.reduce((sum, row) => {

      const isAllowed = row?.price_list_discount_allowed === true

      if (!isAllowed) {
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

  return (
    <Modal open sx={{
      '& .ToolBarContainer': {
        borderRadius: '10px 10px 0 0'
      }
    }}>
      <ModalDialog sx={{
        ...mobileModelCSS, padding: 1, margin: 0, overflow: "hidden", "& .ag-right-header .ag-header-cell-label": {
          justifyContent: "flex-end !important",
          paddingRight: '2px'
        },

        "& .ag-right-header .ag-header-cell-text": {
          textAlign: "right !important",
          width: "100%",
          paddingRight: '2px'
        },
        "& .ag-cell.amount-center": {
          justifyContent: "center !important",
          textAlign: "center !important",
        },
      }}>

        <LayoutSet1
          title={"Overall Discount"}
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
                Discountable Amount : ₹{Number(totalDiscountableAmount ?? 0).toFixed(2)}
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
              width: { xs: "100vw", md: "80vw" },
              overflow: { xs: "scroll", md: "hidden" },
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
                      <SVG_Equipment_Icon fontColor="#077263"></SVG_Equipment_Icon>
                    ) : (
                      <Image
                        width={20}
                        height={20}
                        alt="Patient"
                        src="/images/patient_img.svg"
                      ></Image>
                    )

                    //
                  }
                >
                  <Fds_patient_registration_details_segment2
                    BillingHeaderId={Number(billingHeaderId)}
                    handleGetpatientDetail={handleGetpatientDetail}
                    p_details={billingHeaderId > 0 ? undefined : patientTempDetail}

                  ></Fds_patient_registration_details_segment2>
                </LayoutSet2>
              </Grid>

              <Grid xs={12}>
                <Box
                  className="ag-theme-balham"
                  sx={{
                    width: "100%",
                    height: `100px`,
                    ...agGridCellSx,
                    "& .ag-cell[col-id='discount_rate_percent_display'] .MuiInput-input, \
& .ag-cell[col-id='discount_amount_display'] .MuiInput-input": {
                      textAlign: "right !important",
                    },

                  }}
                >
                  <AgGridReact<IDiscountEntryRow>
                    ref={discountGridRef}
                    rowData={discountEntryRows.filter(
                      (item) => item.discount_type_code !== "MOU_DISC"
                    )}
                    loading={discountTypesLoading}
                    columnDefs={discountColDefs}
                    singleClickEdit={true}
                    gridOptions={{
                      theme: agGridThemeAT
                    }}
                    defaultColDef={{ sortable: false, resizable: true }}
                    domLayout="autoHeight"
                    getRowId={(p) => String(p.data.discount_type_id ?? p.data.discount_type_code)}
                    context={{ totalBillingAmount }}
                  />
                </Box>
              </Grid>

              <Grid xs={12}>
                <Divider />
              </Grid>

              <Grid xs={12}>
                <LayoutSet2 title="Preview" expanded={true}>
                  <Box
                    className="ag-theme-balham"
                    sx={{
                      width: "100%",
                      height: `calc(100vh - 380px)`,
                      ...agGridCellSx,
                      "& .ag-cell.amount-right": { justifyContent: "flex-end !important", textAlign: "right !important" },
                    }}
                  >
                    <AgGridReact<BillingRow>
                      ref={previewGridRef}
                      rowData={previewRowData}
                      columnDefs={previewColDefs}
                      stopEditingWhenCellsLoseFocus={true}
                      gridOptions={{ theme: agGridThemeAT }}
                      defaultColDef={{ sortable: false, resizable: false }}
                      context={{ totalsCount }}
                    />
                  </Box>
                </LayoutSet2>
              </Grid>

            </Grid>
          </DialogContent>

          <Stack direction={'row'} sx={{ justifyContent: "center" }} spacing={3} mt={1.5}>


            <Button variant="outlined" color="danger" onClick={() => { onClose(); }} sx={{ minWidth: "100px" }}>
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

Bms_billing_overall_discount.displayName = "Bms_billing_overall_discount";
export default React.memo(Bms_billing_overall_discount);

