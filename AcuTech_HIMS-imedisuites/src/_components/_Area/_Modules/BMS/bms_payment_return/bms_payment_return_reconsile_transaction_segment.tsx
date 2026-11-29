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
import { IPaymentReturnFormTabDetails } from "./Ibms_payment_return_segment";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import { v4 as uuidv4 } from "uuid";
import {
  GetPaymentReconcileListEP,
  InsertUpdatePaymentReturnReconsileEP,
} from "@acutech_WEP_FORMS/BMS/bms_paymentsWEB/bms_paymentsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { toast } from "react-toastify";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import Loader2 from "../../../../_Layouts/Loader2";
interface IDefault {
  tgl_settle: string;
  txt_search_key: string;
  ddl_bill_item_departement: string | number | null;
  dt_bill_from_date: Date | null;
  dt_bill_to_date: Date | null;
}

const defaultValue: IDefault = {
  txt_search_key: "",
  tgl_settle: "unsettled",
  ddl_bill_item_departement: null,
  dt_bill_from_date: null,
  dt_bill_to_date: null,
};

interface IProps {
  isLoading?: boolean;
  billingHeaderId: number;
  paymentId: number;
  tab_reconcile_transaction?: IPaymentReturnFormTabDetails;
  flag?: string;
  search?: string;
  getPaymentDetails: any;
}
interface IPaymentReturnReconcileList {
  reference_id?: string | undefined;
  payment_bill_id?: number;
  billing_line_id?: number;
  billing_header_id?: number;
  item_id?: number;
  sl_no?: number;
  billDate?: Date | null;
  billNo?: number;
  itemName?: string;
  totalPayableAmount?: number;
  payment_bill_line_id?: number;
  paidAmount?: number;
  duesAmount?: number;
  payableAmount?: number;
  settleAmount?: number;
}
const Bms_payment_return_reconsile_transaction_segment = React.forwardRef(
  (props: IProps, ref) => {
    const tab_reconcile_transaction = props?.tab_reconcile_transaction;
    const columns = tab_reconcile_transaction?.columns;
    const gridRef = React.useRef<AgGridReact>(null);

    const formMethods = useForm<IDefault>({
      defaultValues: defaultValue,
    });
    const [sectionProperty, setSectionProperties] = React.useState({
      isNewLoading: false,
      isSavingLoading: false,
      sectionKey: uuidv4(),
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

    const [rowData, setRowData] = React.useState<IPaymentReturnReconcileList[]>(
      [
        // { sl_no: 1, billDate: '28 jun 2024', billNo: 'IB/00090/24-25', itemName: 'reconsile', totalPayableAmount: 2569, paidAmount: 45211, duesAmount: '87454', payableAmount: 656476, settleAmount: 9090 },
      ]
    );

    const searchKeyWatch = watch("txt_search_key");

    const {
      data: getPaymentReconcileList,
      refetch: refechReconcileList,
      isFetching: fetchReconcileList,
      isLoading: paymentReturnLoading,
    } = useQuery({
      queryKey: [
        "getPaymentReconcileListKey",
        Number(props?.paymentId),
        Number(props?.billingHeaderId),
      ],
      enabled: Number(props?.paymentId) > 0,
      queryFn: async () => {
        const vVlaue = getValues();
        return await GetPaymentReconcileListEP(
          Number(props?.paymentId),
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
    console.log("getMoneyReceiptReconcileList", getPaymentReconcileList);
    React.useEffect(() => {
      if (
        getPaymentReconcileList &&
        getPaymentReconcileList?.data &&
        getPaymentReconcileList?.data.length > 0
      ) {
        const vData = getPaymentReconcileList?.data?.map(
          (
            x: {
              billing_header_id?: number;
              billing_line_id?: number;
              payment_bill_id?: number;
              payment_bill_line_id?: number | null;
              item_id?: number;
              item_name?: string;
              total_payable_amount?: number;
              billing_date?: string;
              billing_number?: string;
              reconsile_amount?: number;
              dues_amount?: number;
              settleAmount?: number | null;
              department_id?: number;
            },
            index: number
          ) => ({
            payment_bill_line_id: x?.payment_bill_line_id,
            payment_bill_id: x?.payment_bill_id,
            billing_line_id: x?.billing_line_id,
            billing_header_id: x?.billing_header_id,
            item_id: x?.item_id,
            sl_no: index + 1,
            billDate: x?.billing_date,
            billNo: x?.billing_number,
            itemName: x?.item_name,
            totalPayableAmount: x?.total_payable_amount,
            paidAmount: x?.reconsile_amount,
            duesAmount: x?.dues_amount,
            payableAmount: x?.dues_amount,
            settleAmount: x?.settleAmount,
          })
        );
        setRowData(vData);
      } else {
        setRowData([]);
      }
    }, [getPaymentReconcileList?.data]);

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
      {
        headerName: columns?.lbl_reconcile_sl_no?.column_display_name_1,
        field: "sl_no",
        width: 70,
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
        width: 120,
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
        width: 150,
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
      //     headerName: columns?.lbl_reconcile_dues_amount?.column_display_name_1,
      //     field: "duesAmount",
      //     cellRendererParams: {
      //         default_value: "duesAmount",
      //     },
      //     editable: false,
      //     width: 120,
      //     hide: !columns?.lbl_reconcile_dues_amount?.column_visibility,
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

    const billItemDepartement = [
      { id: 1, value: "dipartement 1" },
      { id: 2, value: "dipartement 2" },
    ];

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
    console.log("getDepartment", getDepartment);

    const handleOnSearch = async () => {
      await refechReconcileList();
    };
    const handleOnClear = () => {
      reset({ ...defaultValue });
      setValue("ddl_bill_item_departement", "");
    };

    const submit = async () => {
      let paymentReturnReconList: IPaymentReturnReconcileList[] = [];
      paymentReturnReconList.splice(0, paymentReturnReconList.length);
      const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
      gridRef.current?.api.stopEditing();
      const selectedData = selectedNodes?.map((node) =>
        paymentReturnReconList.push({
          reference_id: uuidv4(),
          payment_bill_line_id: node?.data?.payment_bill_line_id,
          payment_bill_id: node?.data?.payment_bill_id,
          billing_line_id: node?.data?.billing_line_id,
          billing_header_id: node?.data?.billing_header_id,
          item_id: node?.data?.item_id,
          sl_no: node?.data?.sl_no,
          billDate: node?.data?.billDate,
          billNo: node?.data?.billNo,
          itemName: node?.data?.itemName,
          totalPayableAmount: node?.data?.totalPayableAmount,
          paidAmount: node?.data?.paidAmount,
          duesAmount: node?.data?.duesAmount,
          payableAmount: node?.data?.payableAmount,
          settleAmount: node?.data?.settleAmount,
        })
      );
      console.log("paymentReturnReconList", paymentReturnReconList);
      if (paymentReturnReconList.length === 0) {
        toast.error("please select at least one reconcile transaction");
        return;
      }

      const jsonObj = {
        json_reconcile_transaction: JSON.stringify(paymentReturnReconList),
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
        const res = await InsertUpdatePaymentReturnReconsileEP(jsonObj);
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
    const handleOnSave = async () => {
      await submit();
    };
    const autoCalculate = () => {
      // setAutoCalculateLoading(true);
      const totalAmt = props?.getPaymentDetails?.balance_amount;
      const receiptAmt = props?.getPaymentDetails?.balance_amount;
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
      // setAutoCalculateLoading(false);
    };
    const calculateExistingValue = () => {
      gridRef.current?.api.stopEditing();
      const filtData = rowData?.filter((x) => Number(x.settleAmount) !== 0);
      const totalAmt =
        props?.getPaymentDetails?.balance_amount -
        Number(filtData[0]?.settleAmount);
      const receiptAmt =
        props?.getPaymentDetails?.balance_amount -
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

    console.log(
      "props?.getMoneyReceiptDetails?.payment_number",
      props?.getPaymentDetails
    );
    return (
      <React.Fragment>
        <LayoutSet2
          title={`${tab_reconcile_transaction?.tab_display_name_1}(${props?.getPaymentDetails?.payment_number})`}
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
              display: Boolean(fetchReconcileList || paymentReturnLoading)
                ? "flex"
                : "none",
            }}
            msg={`Loading Payment Return Reconcile Details...`}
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
                <Grid xs={6} sm={2.6} md={2.6}>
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
                <Grid xs={6} sm={2.6} md={2.6}>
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
                <Grid sm={4} md={4} xs={12}>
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
              gap={1}
            >
              <Box>
                {columns?.btn_auto_calculate?.column_visibility && (
                  <Button
                    sx={{ flex: "1 1 auto" }}
                    size="sm"
                    variant="soft"
                    startDecorator={<CalculateIcon style={{ fontSize: 15 }} />}
                    onClick={() => autoCalculate()}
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
                      startDecorator={<CalculateIcon style={{ fontSize: 15 }} />}
                      onClick={() => calculateExistingValue()}
                    >
                      {
                        columns?.btn_calculate_against_existing_value
                          ?.column_display_name_1
                      }
                    </Button>
                  )}
              </Box>
            </Grid>
            {/* </Grid> */}
            {columns?.lbl_existable_amount?.column_visibility && (
              <Grid md={6} sm={6} xs={12}>
                <Typography fontSize="sm">
                  {columns?.lbl_existable_amount?.column_display_name_1}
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
                width: "100%",
                height: "calc(100vh - 305px )",
                visibility: Boolean(fetchReconcileList || paymentReturnLoading)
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
export default React.memo(Bms_payment_return_reconsile_transaction_segment);
Bms_payment_return_reconsile_transaction_segment.displayName =
  "Bms_payment_return_reconsile_transaction_segment";
