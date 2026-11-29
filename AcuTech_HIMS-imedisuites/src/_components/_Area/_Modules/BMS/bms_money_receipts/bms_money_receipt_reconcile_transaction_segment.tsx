"use client";
import InputRF from "@acutech_lib/InputRF";
import {
  Box,
  Button,
  Grid,
  Typography,
  Option,
  IconButton,
  Stack,
} from "@mui/joy";
import { ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
// import { IAccountCombinationDetailsDefault, IAccountCombinationTabDetails } from './Ifms_account_combinations_section';
import { FormProvider, useForm } from "react-hook-form";
// import { GetAccountCombinationsEP } from '@acutech_WEP_GLOBAL/FMS/fms_account_combinationsWEB/fms_account_combinationsWEB';
import {
  IAccountCombinationDetailsDefault,
  IAccountCombinationTabDetails,
} from "@acutech_modules/FMS/fms_account_combinations/Ifms_account_combinations_section";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import InputAG from "@acutech_lib/CustomAgGridElements/InputAG";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import {
  containerSpacing2CSS,
  toggleButton1CSS,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import SaveIcon from "@mui/icons-material/Save";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import CalculateIcon from "@mui/icons-material/Calculate";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { IMoneyReceiptFormTabDetails } from "./Ibms_money_receipts_segment";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import { v4 as uuidv4 } from "uuid";
import {
  GetReceiptReconcileListEP,
  InsertUpdateReceiptReconsileEP,
} from "@acutech_WEP_FORMS/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import Loader2 from "../../../../_Layouts/Loader2";
interface IDefault {
  tgl_settle?: string;
  dt_bill_from_date?: Date | string | null;
  dt_bill_to_date?: Date | string | null;
  txt_search_key: string;
  ddl_bill_item_departement: string | number | null;
}
interface IMoneyReceiptReconcileList {
  receipt_bill_line_id: number;
  billing_line_id: number;
  item_id?: number;
  receipt_bill_id: number;
  reference_id?: string | undefined;
  sl_no?: number | null;
  billDate?: Date | string;
  billNo?: number | null;
  itemName?: string | undefined;
  totalPayableAmount?: number | null;
  paidAmount?: number | null;
  duesAmount?: number | null;
  payableAmount?: number | null;
  settleAmount?: number | null;
}

const defaultValue: IDefault = {
  tgl_settle: "unsettled",
  ddl_bill_item_departement: null,
  dt_bill_from_date: null,
  dt_bill_to_date: null,
  txt_search_key: "",
};

interface IProps {
  receiptId?: number;
  receipt_number?: string;
  billingHeaderId?: number;
  tab_reconcile_transaction?: IMoneyReceiptFormTabDetails;
  flag?: string;
  search?: string;
  tab_account_combination_details?: IAccountCombinationTabDetails | undefined;
  getMoneyReceiptDetails: any;
  accountComSelectedData?: (
    flag?: string,
    data?: IAccountCombinationDetailsDefault | undefined
  ) => void;
}

const Bms_money_receipt_reconcile_transaction_segment = React.forwardRef(
  (props: IProps, ref) => {
    const tab_reconcile_transaction = props?.tab_reconcile_transaction;
    const columns = tab_reconcile_transaction?.columns;
    const gridRef = React.useRef<AgGridReact>(null);
    const [sectionProperty, setSectionProperties] = React.useState({
      isNewLoading: false,
      isSavingLoading: false,
      sectionKey: uuidv4(),
    });

    const formMethods = useForm<IDefault>({
      defaultValues: defaultValue,
    });

    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      control,
      register,
      formState: { isValid: fromIsValid },
    } = formMethods;

    const {
      data: getMoneyReceiptReconcileList,
      refetch: refechReconcileList,
      isFetching: fetchReconcileList,
      isLoading: reconcileLoading,
    } = useQuery({
      queryKey: [
        "getMoneyReceiptReconcileKey",
        Number(props?.receiptId),
        Number(props?.billingHeaderId),
      ],
      enabled: Number(props?.receiptId) > 0,
      queryFn: async () => {
        const vVlaue = getValues();
        return await GetReceiptReconcileListEP(
          Number(props?.receiptId),
          Number(props?.billingHeaderId),
          Number(vVlaue?.ddl_bill_item_departement),
          vVlaue?.dt_bill_from_date
            ? vVlaue?.dt_bill_from_date.toLocaleString()
            : "",
          vVlaue?.dt_bill_to_date
            ? vVlaue?.dt_bill_to_date.toLocaleString()
            : "",
          true,
          vVlaue?.txt_search_key,
          vVlaue?.tgl_settle ? vVlaue?.tgl_settle : ""
        );
      },
    });
    console.log("getMoneyReceiptReconcileList", getMoneyReceiptReconcileList);
    const { data: getDepartment, refetch: refetchDepartment } = useQuery({
      queryKey: ["getDepartmentsKey", props?.billingHeaderId],
      queryFn: async () => {
        const vjson = {
          flag: "BILLED_DEPARTMENTS_AGAINST_HEADER",
          billing_header_id: Number(props?.billingHeaderId),
        };
        return await GetDepartmentsEP(0, 0, true, 5, 1, JSON.stringify(vjson));
      },
    });
    console.log("getDepartment", getDepartment, props?.receiptId);
    React.useEffect(() => {
      if (Number(props?.billingHeaderId)) {
        refetchDepartment();
      }
    }, [Number(props?.billingHeaderId)]);
    const [rowData, setRowData] = React.useState<IMoneyReceiptReconcileList[]>(
      []
    );

    React.useEffect(() => {
      if (
        getMoneyReceiptReconcileList &&
        getMoneyReceiptReconcileList?.data &&
        getMoneyReceiptReconcileList?.data.length > 0
      ) {
        const vData = getMoneyReceiptReconcileList?.data?.map(
          (
            x: {
              receipt_bill_line_id: number;
              billing_line_id: number;
              item_id: number;
              receipt_bill_id: number;
              billing_date: Date;
              billing_number: number;
              item_name: string;
              total_payable_amount: number;
              reconsile_amount: number;
              dues_amount: number;
              settle_amount: number;
            },
            index: number
          ) => ({
            receipt_bill_line_id: x?.receipt_bill_line_id,
            billing_line_id: x?.billing_line_id,
            item_id: x?.item_id,
            receipt_bill_id: x?.receipt_bill_id,
            sl_no: index + 1,
            billDate: x?.billing_date,
            billNo: x?.billing_number,
            itemName: x?.item_name,
            totalPayableAmount: x?.total_payable_amount,
            paidAmount: x?.reconsile_amount,
            duesAmount: x?.dues_amount,
            payableAmount: x?.dues_amount,
            settleAmount: x?.settle_amount,
          })
        );
        setRowData(vData);
      } else {
        setRowData([]);
      }
    }, [getMoneyReceiptReconcileList?.data]);

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
      {
        headerName: columns?.lbl_reconcile_sl_no?.column_display_name_1,
        field: "sl_no",
        width: 55,
        editable: false,
        valueGetter: "node.rowIndex + 1",
        checkboxSelection: true,
        hide: !columns?.lbl_reconcile_sl_no?.column_visibility,
      },
      {
        headerName: columns?.lbl_bill_date?.column_display_name_1,
        field: "billDate",
        cellEditorParams: {
          children: [],
        },
        cellRendererParams: {
          default_value: "Name",
          labelSelector: "value",
          valueSelector: "Name",
        },
        editable: false,
        width: 100,
        hide: !columns?.lbl_bill_date?.column_visibility,
      },
      {
        headerName: columns?.lbl_reconcile_bill_no?.column_display_name_1,
        field: "billNo",
        cellRendererParams: {
          default_value: "billNo",
        },
        editable: false,
        width: 120,
        hide: !columns?.lbl_reconcile_bill_no?.column_visibility,
      },
      {
        headerName: columns?.lbl_item_name?.column_display_name_1,
        field: "itemName",
        cellRendererParams: {
          default_value: "itemName",
        },
        editable: false,
        width: 140,
        hide: !columns?.lbl_item_name?.column_visibility,
      },
      {
        headerName: columns?.lbl_total_payable_amount?.column_display_name_1,
        field: "totalPayableAmount",
        cellRendererParams: {
          default_value: "totalPayableAmount",
        },
        editable: false,
        width: 150,
        hide: !columns?.lbl_total_payable_amount?.column_visibility,
      },
      {
        headerName: columns?.lbl_reconcile_paid_amount?.column_display_name_1,
        field: "paidAmount",
        cellRendererParams: {
          default_value: "paidAmount",
        },
        editable: false,
        width: 100,
        hide: !columns?.lbl_reconcile_paid_amount?.column_visibility,
      },
      // {
      //   headerName: columns?.lbl_reconcile_dues_amount?.column_display_name_1,
      //   field: "duesAmount",
      //   cellRendererParams: {
      //     default_value: "duesAmount",
      //   },
      //   editable: false,
      //   width: 120,
      //   hide: !columns?.lbl_reconcile_dues_amount?.column_visibility,
      // },
      {
        headerName:
          columns?.lbl_reconcile_payable_amount?.column_display_name_1,
        field: "payableAmount",
        cellRendererParams: {
          default_value: "payableAmount",
        },
        editable: false,
        width: 120,
        hide: !columns?.lbl_reconcile_payable_amount?.column_visibility,
      },
      {
        headerName: columns?.lbl_settle_amount?.column_display_name_1,
        field: "settleAmount",
        cellEditor: InputAG,
        cellRenderer: TextAreaCellRender,
        cellStyle: { paddingLeft: 0, paddingRight: 0 },
        cellRendererParams: {
          default_value: "settleAmount",
        },
        editable: true,
        width: 120,
        hide: !columns?.lbl_settle_amount?.column_visibility,
      },
    ]);
    const handleOnSearch = async () => {
      await refechReconcileList();
    };
    const handleOnClear = () => {
      reset({ ...defaultValue });
      setValue("ddl_bill_item_departement", "");
    };

    const submit = async () => {
      let moneyReceiptReconList: IMoneyReceiptReconcileList[] = [];
      moneyReceiptReconList.splice(0, moneyReceiptReconList.length);
      const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
      gridRef.current?.api.stopEditing();
      const selectedData = selectedNodes?.map((node) =>
        moneyReceiptReconList.push({
          receipt_bill_line_id: node.data.receipt_bill_line_id,
          billing_line_id: node.data.billing_line_id,
          item_id: node.data.item_id,
          receipt_bill_id: node.data.receipt_bill_id,
          reference_id: uuidv4(),
          sl_no: node.data.sl_no,
          billDate: node.data.billDate,
          billNo: node.data.billNo,
          itemName: node.data.itemName,
          totalPayableAmount: node.data.totalPayableAmount,
          paidAmount: node.data.paidAmount,
          duesAmount: node.data.duesAmount,
          payableAmount: node.data.payableAmount,
          settleAmount: node.data.settleAmount,
        })
      );

      console.log("moneyReceiptReconList", moneyReceiptReconList);
      if (moneyReceiptReconList.length === 0) {
        toast.error("please select at least one reconcile transaction");
        return;
      }

      const jsonObj = {
        json_reconcile_transaction: JSON.stringify(moneyReceiptReconList),
        flag: "",
        status: true,
        user_id: 0,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        org_id: 5,
        json_filter: "",
      };
      console.log("jsonData", jsonObj);
      try {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
        const res = await InsertUpdateReceiptReconsileEP(jsonObj);
        toast[res.action as "success"](res?.title);
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        if (res.action === "success") {
          await refechReconcileList();
        }
      } catch (error) {
        toast.error("something went wrong");
      } finally {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
      }
    };
    const [autoCalculateLoading, setAutoCalculateLoading] = React.useState(
      false
    );
    const autoCalculate = () => {
      setAutoCalculateLoading(true);
      const totalAmt = props?.getMoneyReceiptDetails?.total_bill_amt;
      const receiptAmt = props?.getMoneyReceiptDetails?.txt_received_amount;
      const receiptAmtPercent = (receiptAmt * 100) / totalAmt;
      const updatedRowData = rowData?.map((row) => ({
        ...row,
        settleAmount: Math.round(
          (((Number(row.payableAmount) * receiptAmtPercent) / 100) * 100) / 100
        ),
      }));
      setRowData(updatedRowData);
      console.log(
        "gridRef",
        totalAmt,
        receiptAmtPercent,
        gridRef.current?.props?.rowData
      );
      setAutoCalculateLoading(false);
    };
    const calculateExistingValue = () => {
      gridRef.current?.api.stopEditing();
      const filtData = rowData?.filter((x) => Number(x.settleAmount) !== 0);
      const totalAmt =
        props?.getMoneyReceiptDetails?.total_bill_amt -
        Number(filtData[0]?.settleAmount);
      const receiptAmt =
        props?.getMoneyReceiptDetails?.txt_received_amount -
        Number(filtData[0]?.settleAmount);
      const receiptAmtPercent = (receiptAmt * 100) / totalAmt;
      const updated = rowData.map((item) => ({
        ...item,
        settleAmount:
          Number(item.settleAmount) === 0
            ? Math.round(
              (((Number(item.payableAmount) * receiptAmtPercent) / 100) *
                100) /
              100
            )
            : item.settleAmount,
      }));
      setRowData(updated);
      console.log(
        "updated--",
        filtData
        // updated,
        // gridRef?.current?.props?.rowData
      );
    };

    const handleOnSave = async () => {
      await submit();
    };
    console.log("receipt_number", props?.receipt_number);

    return (
      <React.Fragment>
        <LayoutSet2
          title={
            props?.receipt_number
              ? `${tab_reconcile_transaction?.tab_display_name_1} (${props?.receipt_number})`
              : tab_reconcile_transaction?.tab_display_name_1 ?? ""
          }
          widgetIcon={
            <CurrencyExchangeIcon
              sx={{ color: "#007475" }}
            ></CurrencyExchangeIcon>
          }
          expanded={true}
          toolbar={
            <Box about="accordionToolbarContainer">
              {columns?.btn_save?.column_visibility && (
                <Button
                  loadingPosition="start"
                  onClick={handleOnSave}
                  loading={sectionProperty?.isSavingLoading}
                  color="primary"
                  startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}
                >
                  {columns?.btn_save?.column_display_name_1}
                </Button>
              )}
            </Box>
          }
        >
          <Loader2
            sx={{
              display: Boolean(fetchReconcileList || reconcileLoading)
                ? "flex"
                : "none",
            }}
            msg={`Loading Money Receipt Reconcile Details...`}
          ></Loader2>
          <Grid container sx={{ ...containerSpacing2CSS }}>
            <FormProvider {...formMethods}>
              {columns?.tgl_settle?.column_visibility && (
                <Grid sx={{ display: "flex", flexDirection: "row", marginTop: -0.6 }}>
                  <ToggleButtonGroupRF
                    name={"tgl_settle"}
                    label={null}
                    variant={"soft"}
                    color="primary"
                  >
                    {columns?.btn_settle_with_transaction
                      ?.column_visibility && (
                        <Button
                          size="sm"
                          sx={{ ...toggleButton1CSS, whiteSpace: "nowrap" }}
                          value="settled"
                        >
                          {
                            columns?.btn_settle_with_transaction
                              ?.column_display_name_1
                          }
                        </Button>
                      )}
                    {columns?.btn_unsettle_bill?.column_visibility && (
                      <Button
                        size="sm"
                        sx={{ ...toggleButton1CSS, whiteSpace: "nowrap" }}
                        value="unsettled"
                      >
                        {columns?.btn_unsettle_bill?.column_display_name_1}
                      </Button>
                    )}
                  </ToggleButtonGroupRF>
                </Grid>
              )}
              {columns?.ddl_bill_item_departement?.column_visibility && (
                <Grid sm={2.8} xs={12}>
                  <SelectRF
                    name="ddl_bill_item_departement"
                    label={
                      columns?.ddl_bill_item_departement?.column_display_name_1
                    }
                  >
                    {getDepartment?.data?.map(
                      (
                        item: {
                          department_display_name: string;
                          department_id: number;
                        },
                        index: number
                      ) => (
                        <Option key={item?.department_id} value={item?.department_id}>
                          {item?.department_display_name}
                        </Option>
                      )
                    )}
                  </SelectRF>
                </Grid>
              )}
              {columns?.dt_bill_from_date?.column_visibility && (
                <Grid xs={6} sm={2.5}>
                  <DatePickerRF
                    label={columns?.dt_bill_from_date?.column_display_name_1}
                    name="dt_bill_from_date"
                    format="MM/dd/yyyy"
                    inputFormat="MM/dd/yyyy"
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  />
                </Grid>
              )}
              {columns?.dt_bill_to_date?.column_visibility && (
                <Grid xs={6} sm={2.5}>
                  <DatePickerRF
                    label={columns?.dt_bill_to_date?.column_display_name_1}
                    name="dt_bill_to_date"
                    format="MM/dd/yyyy"
                    inputFormat="MM/dd/yyyy"
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  />
                </Grid>
              )}
              {columns?.txt_reconsile_search?.column_visibility && (
                <Grid sm={3.5} md={3.5} xs={12}>
                  <InputRF
                    label={columns?.txt_reconsile_search?.column_display_name_1}
                    name="txt_search_key"
                    variant="outlined"
                  />
                </Grid>
              )}
            </FormProvider>
            <Grid xs={12} md={2}>
              <Stack
                marginTop={2}
                spacing={0.5}
                direction="row"
                height={"28px"}
              >
                {columns?.btn_reconsile_search?.column_visibility && (
                  <Button
                    fullWidth
                    sx={{ padding: "5px 10px" }}
                    size="sm"
                    title="Search"
                    variant="soft"
                    color="warning"
                    startDecorator={<SearchIcon />}
                    onClick={handleOnSearch}
                    loading={fetchReconcileList}
                  >
                    {columns?.btn_reconsile_search?.column_display_name_1}
                  </Button>
                )}
                {columns?.btn_clear_all?.column_visibility && (
                  <IconButton
                    sx={{ padding: "5px 10px", height: "24px" }}
                    variant="soft"
                    color="danger"
                    title="Clear"
                    size="sm"
                    onClick={handleOnClear}
                  >
                    <ClearAllIcon></ClearAllIcon>
                  </IconButton>
                )}
              </Stack>
            </Grid>
            <Grid
              sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}
              gap={0.5}
            >
              <Box>
                {columns?.btn_auto_calculate?.column_visibility && (
                  <Button
                    sx={{ flex: "1 1 auto" }}
                    size="sm"
                    variant="soft"
                    startDecorator={<CalculateIcon />}
                    onClick={autoCalculate}
                    loading={autoCalculateLoading}
                  >
                    {columns?.btn_auto_calculate?.column_display_name_1}
                  </Button>
                )}
              </Box>
              <Box>
                {columns?.btn_calculate_against_existing_value
                  ?.column_visibility && (
                    <Button
                      variant="soft"
                      sx={{ flex: "1 1 auto" }}
                      size="sm"
                      onClick={calculateExistingValue}
                      startDecorator={<CalculateIcon />}
                    >
                      {
                        columns?.btn_calculate_against_existing_value
                          ?.column_display_name_1
                      }
                    </Button>
                  )}
              </Box>
            </Grid>

            {columns?.lbl_settled_amount?.column_visibility && (
              <Grid md={6} sm={6} xs={12}>
                <Typography fontSize="sm">
                  {columns?.lbl_settled_amount?.column_display_name_1}
                </Typography>
              </Grid>
            )}
            {columns?.lbl_balance_amount?.column_visibility && (
              <Grid md={6} sm={6} xs={12}>
                <Typography fontSize="sm">
                  {columns?.lbl_balance_amount?.column_display_name_1}
                </Typography>
              </Grid>
            )}
          </Grid>
          <Grid sm={12}>
            <Box
              className="ag-theme-balham"
              sx={{
                maxWidth: "calc(100dvw - 32px)",
                height: "calc(100vh - 305px )",
                visibility: Boolean(fetchReconcileList || reconcileLoading)
                  ? "hidden"
                  : "visible",
              }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                gridOptions={{
                  theme: agGridThemeAT,
                }}
                columnDefs={columnDefs}
                singleClickEdit
                rowSelection={"multiple"}
              />
            </Box>
          </Grid>
        </LayoutSet2>
      </React.Fragment>
    );
  }
);
export default React.memo(Bms_money_receipt_reconcile_transaction_segment);
Bms_money_receipt_reconcile_transaction_segment.displayName =
  "Bms_money_receipt_reconcile_transaction_segment";
