import * as React from "react";
import {
  Box,
  Grid,
  Tooltip,
  Typography,
  Stack,
  Button,
  Textarea,
  IconButton,
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import {
  ColDef,
  GetRowIdParams,
  ICellRendererParams,
} from "ag-grid-community";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import LayoutSet1 from "../../../../../_Layouts/LayoutSet1";
import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { IBmsReqReturnDetailsTabDetails } from "../IBmsBillingColumnFormRules";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import {
  GetItemForReqReturnEP,
  InsertBillingLineReturnItemEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { IGetItemForReqReturnEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { toastAT } from "@acutech_lib/ToastAT";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { format } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";
import InputRF from "@acutech_lib/InputRF";
import { IClickNavItem } from "../Ibms_billing";

const columnPaddding = { paddingLeft: 4, paddingRight: 4 };

const CustomHeader = (props: { displayName: string }) => {
  return (
    <div style={{ paddingLeft: "4px", paddingRight: "4px", margin: "0px" }}>
      {props?.displayName}
    </div>
  );
};

export interface IRequisitionDetails {
  requisition_number: string;
  requisition_date: string;
}

export interface IItemResult {
  uuid: string;
  requisition_line_id: number;
  billing_line_id: number;
  billing_header_id: number;
  bill_no: string;
  bill_date: string;
  department: string;
  item_name: string;
  returnable_qty: number;
  return_qty: number;
  uom_name: string;
  quantity_uom_id: number;
  price_incl_tax: number;
  batch_no: string;
  exp: string;
  org_batch_no: string;
}

interface IDefaultValue {
  txt_filter: string;
  txt_return_remarks: string;
}

const defaultValue: IDefaultValue = {
  txt_filter: "",
  txt_return_remarks: "",
};


interface IProps {
  searchResultWatch: IRegistrationSearchReasult | undefined;
  tab_details?: IBmsReqReturnDetailsTabDetails | undefined;
  requisition_header_id: number;
  bill_type?: string;
  onSuccess?: ({ billing_header_id, temp_bill_number }: { billing_header_id: number, temp_bill_number: string,isRejected:boolean }) => void;
  navClickProps: IClickNavItem
  requisition_details: IRequisitionDetails
}

const Bms_billing_requisition_return_sgm = ({
  searchResultWatch,
  tab_details,
  requisition_header_id,
  bill_type,
  onSuccess,
  requisition_details,
  navClickProps,
  ref
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = tab_details?.columns;
  const { SessionUser } = useCheckAuthentication();

  const gridRef = React.useRef<AgGridReact<IItemResult>>(null);

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const { setValue, handleSubmit } = formMethods;

  const [returnItems, setReturnItems] = React.useState<IItemResult[]>([]);

  const {
    data: reqReturnItemsRes,
    isLoading: isItemsLoading,
    isFetching: isItemsFetching,
  } = useQuery<IGetItemForReqReturnEP[]>({
    queryKey: ["GetItemForReqReturn", requisition_header_id],
    enabled: requisition_header_id > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetItemForReqReturnEP(
        0,                                   // billing_header_id
        "",                                  // reference_number
        bill_type ?? "",                     // bill_type
        requisition_header_id.toString(),    // requisition_header_id
        "",                                  // flag
        true,                                // status
        SessionUser?.org_id ?? 5,            // org_id
        SessionUser?.installation_id ?? 1,   // installation_id
        ""                                   // json_filter
      );

      return res?.data ?? [];
    },
  });

    const onHandleSubmit = async (flag: "SAVE" | "REJECT", onLoading?: (loading: boolean) => void) => {

    let res = null;

    await handleSubmit(
      (param: IDefaultValue) => {
        res = getData(flag, onLoading, param?.txt_return_remarks);

      },
      (param: FieldErrors<IDefaultValue>) => {

        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();

    return res;
  }

  React.useImperativeHandle(ref, () => ({
    getData: onHandleSubmit,
  }),[onHandleSubmit]);

  React.useEffect(() => {
    if (!reqReturnItemsRes) return;

    const mapped: IItemResult[] = reqReturnItemsRes.map((item) => ({
      uuid: uuidv4(),
      requisition_line_id: item.requisition_line_id,
      billing_line_id: item.billing_line_id,
      billing_header_id: item.billing_header_id,
      bill_no: item.temp_bill_no || item.billing_number,
      bill_date: item.billing_date,
      department: item.department_name,
      item_name: item.item_name,
      returnable_qty: Number(item.returnable_qty ?? 0),
      return_qty: Number(item.return_qty ?? item.returnable_qty ?? 0),
      uom_name: item.uom,
      quantity_uom_id: item.quantity_uom_id,
      price_incl_tax: Number(item.unit_price ?? 0),
      batch_no: item.batch_number,
      exp: item.exp_date_show,
      org_batch_no: item.original_batch_no,
    }));

    setReturnItems(mapped);
  }, [reqReturnItemsRes]);

  React.useEffect(()=>{
    if(navClickProps && navClickProps?.remarks  && navClickProps?.remarks !== ""){
      setValue("txt_return_remarks",navClickProps?.remarks ?? "");
    }
  },[navClickProps])

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return params?.data?.uuid;
  }, []);

  const onCellValueChanged = React.useCallback((event: any) => {
    const updatedId = event?.data?.uuid;

    setReturnItems((prev) =>
      prev.map((item) =>
        item.uuid === updatedId
          ? { ...item, return_qty: event?.data?.return_qty }
          : item,
      ),
    );
  }, []);

  const handleDeleteRow = React.useCallback((row: IItemResult) => {
    setReturnItems((prev) => prev.filter((x) => x.uuid !== row.uuid));
  }, []);

  const DeleteCellRenderer = React.useCallback(
    (params: ICellRendererParams) => {
      return (
        <Tooltip title="Remove item" arrow>
          <IconButton
            size="sm"
            color="danger"
            onClick={() => handleDeleteRow(params?.data as IItemResult)}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      );
    },
    [handleDeleteRow],
  );

  const columnDefs: ColDef<IItemResult>[] = React.useMemo(
    () => [
      {
        headerName: columns?.lbl_sl_no?.column_display_name_1 ?? "#",
        headerTooltip: columns?.lbl_sl_no?.column_tool_tip ?? "",
        hide: columns?.lbl_sl_no?.column_visibility === false,
        maxWidth: 45,
        headerComponentParams: { style: columnPaddding },
        valueGetter: (params) => (params?.node?.rowIndex ?? 0) + 1,
        cellStyle: { ...columnPaddding, textAlign: "center" },
        headerComponent: CustomHeader,
      },
      {
        headerName: columns?.lbl_bill_no?.column_display_name_1 ?? "Bill Number",
        headerTooltip: columns?.lbl_bill_no?.column_tool_tip ?? "",
        hide: columns?.lbl_bill_no?.column_visibility === false,
        field: "bill_no",
        width: 95,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
        filter: true,
      },
      {
        headerName: columns?.lbl_bill_date?.column_display_name_1 ?? "Bill Date",
        headerTooltip: columns?.lbl_bill_date?.column_tool_tip ?? "",
        hide: columns?.lbl_bill_date?.column_visibility === false,
        field: "bill_date",
        width: 140,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
      },
      {
        headerName: columns?.lbl_department?.column_display_name_1 ?? "Department",
        headerTooltip: columns?.lbl_department?.column_tool_tip ?? "",
        hide: columns?.lbl_department?.column_visibility === false,
        field: "department",
        width: 90,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
      },
      {
        headerName: columns?.lbl_item_name?.column_display_name_1 ?? "Item Name",
        headerTooltip: columns?.lbl_item_name?.column_tool_tip ?? "",
        hide: columns?.lbl_item_name?.column_visibility === false,
        field: "item_name",
        minWidth: 180,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
        filter: true,
        tooltipValueGetter: (params) => params?.data?.item_name ?? "",
      },
      {
        headerName: columns?.lbl_uom_name?.column_display_name_1 ?? "UOM",
        headerTooltip: columns?.lbl_uom_name?.column_tool_tip ?? "",
        hide: columns?.lbl_uom_name?.column_visibility === false,
        field: "uom_name",
        width: 50,
        cellStyle: { ...columnPaddding, textAlign: "center" },
        headerComponent: CustomHeader,
      },
      {
        headerName: columns?.lbl_qty?.column_display_name_1 ?? "Qty.",
        headerTooltip: columns?.lbl_qty?.column_tool_tip ?? "",
        hide: columns?.lbl_qty?.column_visibility === false,
        field: "return_qty",
        editable: true,
        width: 50,
        cellStyle: { ...columnPaddding, textAlign: "center" },
        headerComponent: CustomHeader,
        cellEditor: "agNumberCellEditor",
        cellEditorParams: (params: any) => ({
          min: 0,
          max: params?.data?.returnable_qty ?? 0,
          precision: 2,
        }),
        valueSetter: (params) => {
          let newValue = Number(params.newValue);

          if (Number.isNaN(newValue) || newValue < 0) {
            newValue = 0;
          }

          if (newValue > (params.data?.returnable_qty ?? 0)) {
            newValue = params.data?.returnable_qty ?? 0;
          }

          params.data.return_qty = newValue;
          return true;
        },
        tooltipValueGetter: (params) =>
          `Max returnable: ${params?.data?.returnable_qty ?? 0}`,
      },
      {
        headerName: columns?.lbl_price_incl_tax?.column_display_name_1 ?? "Price",
        headerTooltip: columns?.lbl_price_incl_tax?.column_tool_tip ?? "",
        hide: columns?.lbl_price_incl_tax?.column_visibility === false,
        field: "price_incl_tax",
        width: 70,
        type: "numericColumn",
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
      },
      {
        headerName: columns?.lbl_batch_no?.column_display_name_1 ?? "Batch #",
        headerTooltip: columns?.lbl_batch_no?.column_tool_tip ?? "",
        hide: columns?.lbl_batch_no?.column_visibility === false,
        field: "batch_no",
        width: 90,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
      },
      {
        headerName: columns?.lbl_exp?.column_display_name_1 ?? "Exp.",
        headerTooltip: columns?.lbl_exp?.column_tool_tip ?? "",
        hide: columns?.lbl_exp?.column_visibility === false,
        field: "exp",
        width: 70,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
      },
      {
        headerName:
          columns?.lbl_org_batch_no?.column_display_name_1 ?? "Org. Batch #",
        headerTooltip: columns?.lbl_org_batch_no?.column_tool_tip ?? "",
        hide: columns?.lbl_org_batch_no?.column_visibility === false,
        field: "org_batch_no",
        maxWidth: 110,
        cellStyle: columnPaddding,
        headerComponent: CustomHeader,
      }
    ],
    [columns, DeleteCellRenderer],
  );

  const validateReturn = (flag: "SAVE" | "REJECT") => {
    if (!returnItems || returnItems.length === 0) {
      toast.error("No items available to process.");
      return false;
    }

    if (flag === "SAVE" && !returnItems.some((x) => Number(x.return_qty) > 0)) {
      toast.error("Please enter return quantity for at least one item.");
      return false;
    }

    return true;
  };



  const getData = async (flag: "SAVE" | "REJECT", onLoading?: (loading: boolean) => void, remarks?: string) => {
    if (!validateReturn(flag)) return;

    try {
      onLoading?.(true);

      const itemsToSend =
        flag === "SAVE"
          ? returnItems.filter((x) => Number(x.return_qty) > 0)
          : returnItems;

      const payload = itemsToSend?.map((item, index) => ({
        internal_requisition_line_id: item.requisition_line_id,
        billing_line_id: item.billing_line_id,
        billing_header_id: item.billing_header_id,
        line_number: index + 1,
        unit_price: item.price_incl_tax,
        quantity_uom_id: item.quantity_uom_id,
        return_qty_1: flag === "SAVE" ? Number(item.return_qty ?? 0) : 0,
        quantity: flag === "SAVE" ? Number(item.return_qty ?? 0) : 0,
        created_by: SessionUser?.user_id ?? 0,
        remarks: remarks
      }));

      const res = await InsertBillingLineReturnItemEP({
        json_return_item: JSON.stringify(payload),
        bill_type: bill_type ?? "",
        status: true,
        location_id: 1,
        json_filter: JSON.stringify({
          flag: flag,
        }),
      });

      console.log('InsertBillingLineReturnItemEP--',res);
      

      toast[res.action as "success"](res?.title);

      if (res.action === "success") {
        onSuccess?.({
          billing_header_id: res?.data?.billing_header_id,
          temp_bill_number: res?.data?.temp_bill_number,
          isRejected:flag === "REJECT"
        });
      }
    } catch (e) {
      toast.error("Something went wrong. Please try again");
    } finally {
      onLoading?.(false);
    }
  };

  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12}>
        <LayoutSet1
          title="Requisition Return Details"
          subtitle={
            <Typography marginLeft={'4px'}>
              <Tooltip arrow title={"Requisition Number"}>
                <span>{requisition_details?.requisition_number}</span>
              </Tooltip>

              <React.Fragment>
                {" | "}
                <Tooltip arrow title={"Requisition Date"}>
                  <span>{format(new Date(requisition_details?.requisition_date), GlobalDateTimeFormat())}</span>
                </Tooltip>
              </React.Fragment>
            </Typography>
          }
        >
          <FormProvider {...formMethods}>
            <InputRF
              name="txt_return_remarks"
              label="Remarks / Reason"
              title="Enter remarks for return"
              rules={{ ...vsTextFielderequired("Please enter return remark.") }}
              isRequired
              disabled={Boolean(navClickProps && navClickProps?.remarks  && navClickProps?.remarks !== "")}
            />

          </FormProvider>

          <Box
            className="ag-theme-balham"
            sx={{
              width: "100%",
              height: "calc(100vh - 235px)",
              "--ag-cell-horizontal-padding": 0,
              mt:1
            }}
          >
            <AgGridReact<IItemResult>
              ref={gridRef}
              rowData={isItemsLoading ? null : returnItems}
              columnDefs={columnDefs}
              getRowId={getRowId}
              onCellValueChanged={onCellValueChanged}
              stopEditingWhenCellsLoseFocus={true}
              gridOptions={{
                theme: agGridThemeAT,
              }}
              loading={isItemsLoading || isItemsFetching}
              overlayNoRowsTemplate={"No Items Found"}
            ></AgGridReact>
          </Box>
        </LayoutSet1>
      </Grid>
    </Grid>
  );
};

export default React.memo(Bms_billing_requisition_return_sgm);
Bms_billing_requisition_return_sgm.displayName =
  "Bms_billing_requisition_return_sgm";