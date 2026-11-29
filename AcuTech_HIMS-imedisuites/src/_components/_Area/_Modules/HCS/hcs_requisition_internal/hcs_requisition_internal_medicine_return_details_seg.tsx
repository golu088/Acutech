"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { Box, Grid, Stack, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useQuery } from "@tanstack/react-query";
import { GetBillDetailsForReturnRequisitionEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { toast } from "react-toastify";
import { Any } from "@react-spring/web";
import { CSSToolbarTextStyleTitle1 } from "@acutech_appearance/customStyle";
import { SxProps, Tooltip } from "@mui/material";
import { IPatientReqDetailsTabDetails } from "./Ihcs_requisition_internal_section";
import { Padding } from "@mui/icons-material";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";

interface IDefaultValue {
  ddl_primary_consultant_department_id?: number;
  ddl_primary_consultant_id?: number;
}
const intialValue: IDefaultValue = {
  ddl_primary_consultant_department_id: 0,
  ddl_primary_consultant_id: 0,
};

const TextBoxRenderer = (props: any) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.setValue(e.target.value);
  };

  return (
    <input
      type="text"
      min={0}
      value={props.value ?? ""}
      onChange={handleChange}
      className="ag-input-field-input ag-text-field-input"
      style={{ width: "100%" }}
    />
  );
};

const NumberInputRenderer = (props: any) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // const val = e.target.value;
    // const parsed = parseFloat(val);
    // props.setValue(val === "" ? null : isNaN(parsed) ? null : parsed);
    props.setValue(e.target.value);
  };

  return (
    <input
      type="number"
      value={props.value ?? ""}
      onChange={handleChange}
      className="ag-input-field-input ag-text-field-input"
      style={{ width: "100%" }}
    />
  );
};

interface Iprops {
  // patient_encounter_id?: number;
  billDetailsList?: any;
  tab_medicine_return_requisition?: IPatientReqDetailsTabDetails | undefined;
}
const Hcs_requisition_internal_medicine_return_details_seg = ({
  //ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_medicine_return_requisitions =
    props?.tab_medicine_return_requisition;
  const column = props?.tab_medicine_return_requisition?.columns;
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: intialValue,
  });
  const gridRef = React.useRef<AgGridReact>(null);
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

  //   React.useImperativeHandle(
  //     ref,
  //     () => ({
  //       getPrimaryData: async () => {
  //         let isValidated = true;
  //         let params: IDefaultValue = intialValue;
  //         await handleSubmit(
  //           (param: IDefaultValue) => {
  //             // params = param
  //             params = { ...param };
  //           },
  //           (param: FieldErrors<IDefaultValue>) => {
  //             isValidated = false;
  //             const fieldError = (Object.keys(
  //               param
  //             )[0] as unknown) as IDefaultValue;
  //             const eProperty = (fieldError as unknown) as keyof FieldErrors<
  //               IDefaultValue
  //             >;
  //             toast.error(param[eProperty]?.message);
  //           }
  //         )();
  //         return { isValidated, params };
  //       },
  //       async getData() {
  //         const selectedNodes = await gridRef?.current?.api;
  //         gridRef.current?.api.stopEditing();
  //         const allRows: any[] = [];
  //         gridRef.current?.api?.forEachNode((node) => {
  //           const data = node.data;
  //           if (
  //             data?.return_qty !== "" &&
  //             data?.return_qty !== null &&
  //             Number(data?.return_qty) !== 0
  //           ) {
  //             allRows.push(data);
  //           }
  //         });
  //         console.log("selectedData", selectedNodes);

  //         console.log("selectedData1", allRows);
  //         return allRows;
  //       },
  //       async clearAll() {
  //         setRowData([]);
  //         return rowData;
  //       },
  //     }),
  //     [gridRef]
  //   );

  const [rowData, setRowData] = React.useState<any[]>([]);

  const gridStyle = React.useMemo(
    () => ({ height: "60vh", width: "100%" }),
    []
  );
  const itemDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "2px",
      }}
      px={1}
    >
      {/* <Avatar
        sx={{
          background: "#556cd6 ",
          width: 22,
          height: 22,
          mt: "2px",
          fontSize: "0.9rem",
          padding: "5px",
          color: "white",
        }}
      >
        {props?.data?.doctor_details?.avtar ?? ""}
      </Avatar> */}
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            fontWeight: "bold",

            whiteSpace: "break-spaces",
          }}
          lineHeight={1}
        >
          {props?.data?.item_name}
        </Typography>

        {/* <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            level="title-md"
            sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
          >
            {props?.data?.department_name}
          </Typography>
        </Box> */}
      </Stack>
    </Box>
  );

  const billDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            //  level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {props?.data?.billing_date ??
              isParseDateFormatter(
                props.data.billing_date,
                GlobalDateTimeFormat()
              )}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.temp_bill_no}
        </Typography>
      </Stack>
    </Box>
  );

  const quantityDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            // level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {Number(props?.data?.quantity).toFixed(2)}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.uom}
        </Typography>
      </Stack>
    </Box>
  );

  const expBatchDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            //level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {props?.data?.exp_date_show}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.batch_number}
        </Typography>
      </Stack>
    </Box>
  );
  const commonStyle: SxProps = {
    fontSize: "11px",
    fontWeight: "bold",
  };

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: column?.lbl_sl_number?.column_display_name_1,
      headerTooltip: column?.lbl_sl_number?.column_tool_tip ?? "",
      width: 40,
      valueGetter: (params: any) => params.node.rowIndex + 1,
      //checkboxSelection: true,
      pinned: "left",
    },
    // {
    //   headerName: "Billing Date",
    //   field: "billing_date",
    //   width: 150,
    // },
    // {
    //   headerName: "Temp Bill No",
    //   field: "temp_bill_no",
    //   width: 90,
    // },

    {
      headerName: column?.lbl_line_id?.column_display_name_1,
      headerTooltip: column?.lbl_line_id?.column_tool_tip ?? "",

      field: "line_id",
      width: 60,
    },

    {
      headerName: column?.lbl_bill_details?.column_display_name_1,
      headerTooltip: column?.lbl_bill_details?.column_tool_tip ?? "",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params1", params);
        return billDetails(params);
      },
      width: 130,
    },

    {
      headerName: column?.lbl_Item_Details?.column_display_name_1,
      headerTooltip: column?.lbl_Item_Details?.column_tool_tip ?? "",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params1", params);
        return itemDetails(params);
      },
      width: 175,
    },
    // {
    //   headerName: "Department",
    //   field: "department",
    //   width: 120,
    // },
    // {
    //   headerName: "Item Name",
    //   field: "item_name",
    //   width: 160,
    // },

    {
      headerName: column?.lbl_rrtn_qty?.column_display_name_1,
      headerTooltip: column?.lbl_rrtn_qty?.column_tool_tip ?? "",
      field: "quantity",
      width: 80,
      cellStyle: { textAlign: "right" },
      valueFormatter: (params) => Number(params.value).toFixed(2),
    },

    {
      headerName: column?.lbl_mrp?.column_display_name_1,
      headerTooltip: column?.lbl_batch?.column_tool_tip ?? "",
      field: "unit_price",
      cellStyle: { textAlign: "right" },
      width: 90,
      valueFormatter: (params) => Number(params.value).toFixed(2),
    },
    {
      headerName: column?.lbl_batch?.column_display_name_1,
      headerTooltip: column?.lbl_batch?.column_tool_tip ?? "",
      field: "batch_number",
      width: 100,
    },
    {
      headerName: column?.lbl_Exp?.column_display_name_1,
      headerTooltip: column?.lbl_batch?.column_tool_tip ?? "",
      field: "exp_date_show",
      width: 100,
    },

    // {
    //   headerName: "Req. Date.",
    //   field: "req_date",
    //   width: 100,
    // },
  ]);

  React.useEffect(() => {
    setRowData(props?.billDetailsList?.data ?? []);
  }, [props?.billDetailsList?.data]);
  console.log("rowData", rowData);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_medicine_return_requisitions?.tab_display_name_1}
        // subtitle={
        //   props?.billDetailsList?.data[0]?.value === "CANCELLED"
        //     ? props?.billDetailsList?.data[0]?.cancelled_remarks
        //     : props?.billDetailsList?.data[0]?.value === "REJECTED"
        //     ? props?.billDetailsList?.data[0]?.rejected_remarks
        //     : ""
        // }

        subtitle={
          props?.billDetailsList?.data &&
          props.billDetailsList.data.length > 0 && (
            <Typography>
              {props.billDetailsList.data[0]?.requisition_number && (
                <Tooltip arrow title="Requisition Number">
                  <span>
                    <strong>Requisition No:</strong>{" "}
                    {props.billDetailsList.data[0].requisition_number}
                  </span>
                </Tooltip>
              )}

              {props.billDetailsList.data[0]?.req_date && (
                <>
                  {" | "}
                  <Tooltip
                    arrow
                    title={tab_medicine_return_requisitions?.tab_tool_tip}
                  >
                    <span>
                      <strong>
                        {tab_medicine_return_requisitions?.tab_display_name_2}
                      </strong>{" "}
                      {props.billDetailsList.data[0].req_date}
                    </span>
                  </Tooltip>
                </>
              )}
            </Typography>
          )
        }
        toolbar={
          <Grid container>
            <Grid xs={12} sm={6} md={12} sx={{ paddingTop: "7px" }}>
              <Stack
                direction="row"
                alignItems="center"
                gap={0.5}
                sx={{ color: "#007475" }}
              >
                {props?.billDetailsList?.data && (
                  <React.Fragment>
                    {/* <Stack direction={"row"} gap={0.5}>
                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }} noWrap>
                        {" "}
                        {"Requisition No"}
                      </Typography>

                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                        {" : "}
                      </Typography>
                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }} noWrap>
                        {` ${props?.billDetailsList?.data[0]?.requisition_number}  |`}
                      </Typography>
                    </Stack> */}

                    <Stack direction={"row"} gap={0.5}>
                      <Typography
                        sx={{
                          ...commonStyle,
                          //minWidth: "57px",
                          color: "black",
                          //...sxLabel,
                        }}
                        noWrap
                      >
                        {" "}
                        {"Status"}
                      </Typography>

                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                        {" : "}
                      </Typography>
                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }} noWrap>
                        {props?.billDetailsList?.data[0]?.value ===
                          "CANCELLED" ||
                        props?.billDetailsList?.data[0]?.value ===
                          "REJECTED" ? (
                          <span style={{ color: "#f44336" }}>
                            {` ${props?.billDetailsList?.data[0]?.value}`}
                          </span>
                        ) : (
                          <span style={{ color: "#4caf50" }}>
                            {` ${props?.billDetailsList?.data[0]?.value}`}
                          </span>
                        )}
                      </Typography>
                    </Stack>
                  </React.Fragment>
                )}
              </Stack>
            </Grid>
          </Grid>
        }
      >
        <Box>
          <Stack spacing={1} mb={1} direction={"row"}>
            {props?.billDetailsList?.data?.[0]?.rejected_remarks ||
              (props?.billDetailsList?.data?.[0]?.cancelled_remarks && (
                <Typography sx={{ ...CSSToolbarTextStyleTitle1 }} noWrap>
                  <strong>Remarks:</strong>{" "}
                  <span style={{ color: "#f44336" }}>
                    {props?.billDetailsList?.data[0]?.value === "CANCELLED"
                      ? props?.billDetailsList?.data[0]?.cancelled_remarks
                      : props?.billDetailsList?.data[0]?.value === "REJECTED"
                      ? props?.billDetailsList?.data[0]?.rejected_remarks
                      : ""}
                  </span>
                </Typography>
              ))}
            {props?.billDetailsList?.data?.[0]?.cancel_reason && (
              <Typography sx={{ ...CSSToolbarTextStyleTitle1 }} noWrap>
                {" | "} <strong>Cancel Reason:</strong>{" "}
                {props.billDetailsList.data[0].cancel_reason}
              </Typography>
            )}
          </Stack>
          <Box
            className="ag-theme-balham"
            sx={{ height: "calc(100vh - 230px )" }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              gridOptions={{
                theme: agGridThemeAT,
              }}
            />
          </Box>
        </Box>
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(Hcs_requisition_internal_medicine_return_details_seg);
Hcs_requisition_internal_medicine_return_details_seg.displayName =
  "Hcs_requisition_internal_medicine_return_details_seg";
