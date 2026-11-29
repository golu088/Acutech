"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { Box, IconButton } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { SxProps, Tooltip } from "@mui/material";
import {
  GlobalDateTimeFormat, isParseDateFormatter
} from "@acutech_utils/appConstants";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import { IPatientImmDetailsTabDetails } from "./Iemr_patient_immunizations_section";
ModuleRegistry.registerModules([AllCommunityModule]);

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
export interface IPatientImmunizationRecord {
  patient_immu_record_id: number;
  patient_encounter_id: number;
  patient_admission_number: string;
  encounter_type: string;
  immunization_name: string;
  Date_of_injection: string;
  sequence_number: string;
  body_side_of_inj: string;
  Drug_route_code: string;
  volume: string;
  next_due_date: string;
  precaution: string;
  Lot_number: string;
  Expiration_date: string;
  Manufacture: string;
  outside_facility_name: string | null;
}
const ActionCellRenderer = (props: ICellRendererParams) => {
  debugger
  const editingCells = props.api.getEditingCells();
  // const isCurrentRowEditing = editingCells.some(
  //   (cell) => cell.rowIndex === props.node.rowIndex
  // );

  const handleActionClick = (action: string) => {
    const params = { ...props, event: { target: { dataset: { action } } } };
    props?.context?.onCellClicked(params)

  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-around",
      }}
    >

      <React.Fragment>
        <Tooltip arrow title="Edit" sx={{ mx: 0.5 }}>
          <IconButton
            onClick={() => handleActionClick("edit")}
            variant="solid"
            color="neutral"
            sx={{ minWidth: '25px', minHeight: '27px' }}
          >
            <EditIcon sx={{ ...iconSize_15px }} />
          </IconButton>
        </Tooltip>
      </React.Fragment>

    </Box>
  );
};


interface Iprops {
  // patient_encounter_id?: number;
  handleonCellClicked: ((params: any) => void)
  immunizationRecordLists?: IPatientImmunizationRecord[]
  tab_Immunizations_list?: IPatientImmDetailsTabDetails | undefined;

}
const Emr_patient_immunizations_details_seg = ({
  //ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_medicine_return_requisitions =
    props?.tab_Immunizations_list;
  var column = props?.tab_Immunizations_list?.columns;
  console.log("column121", column)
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


  const [rowData, setRowData] = React.useState<any[]>([]);


  console.log("rowData", rowData);

  const gridStyle = React.useMemo(
    () => ({ height: "60vh", width: "100%" }),
    []
  );



  const actionCellRendererMemo = React.useCallback(

    (props: ICellRendererParams) => ActionCellRenderer(props),

    []
  );
  const commonStyle: SxProps = {
    fontSize: "11px",
    fontWeight: "bold",
  };

  const onCellClicked = React.useCallback((params: any) => {
    const action = params.event.target.dataset.action;
    console.log(
      "paramsparams",
      params?.data
    );
    props?.handleonCellClicked(params?.data)

  }, []);

  const columnDefs = React.useMemo<ColDef[]>(() => [
    {
      headerName: column?.lbl_sl?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_sl?.column_tool_tip ?? "",
      // width: 60,
      minWidth: 60,
      maxWidth: 100,
      flex: 1,
      valueGetter: (params: any) => params.node.rowIndex + 1,
      //checkboxSelection: true,
      pinned: "left",
      hide: !column?.lbl_sl?.column_visibility,
    },


    {
      headerName: column?.ibl_date_of_inj?.column_display_name_1 ?? "",
      headerTooltip: column?.ibl_date_of_inj?.column_tool_tip ?? "",

      field: "Date_of_injection",
      // width: 150,
      minWidth: 150,
      maxWidth: 200,
      flex: 1,
      valueFormatter: (params) => {
        return isParseDateFormatter(
          params?.data?.Date_of_injection,
          GlobalDateTimeFormat()
        );
      },
      // cellRenderer: (params: ICellRendererParams) => {
      //   const dateValue = params?.data?.Date_of_injection;
      //   return dateValue ? (
      //     <>
      //       <Typography sx={{ ...CSSTiltle1 }}>
      //         {format(parseISO(dateValue), GlobalDateFormat())}
      //       </Typography>
      //       <Typography sx={{ ...CSSSubTiltle1 }}>
      //         {format(parseISO(dateValue), GlobalTimeFormat())}
      //       </Typography>

      //     </>
      //   ) : (
      //     ""
      //   );
      // },
      hide: !column?.ibl_date_of_inj?.column_visibility,
    },

    {
      headerName: column?.lbl_visit_number?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_visit_number?.column_tool_tip ?? "",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      field: "patient_admission_number",
      //   cellRenderer: (params: ICellRendererParams) => {
      //     console.log("params1", params);
      //     return billDetails(params);
      //   },
      // width: 140,
      minWidth: 180,
      maxWidth: 200,
      flex: 1,
      hide: !column?.lbl_visit_number?.column_visibility,
    },

    {
      headerName: column?.lbl_type?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_type?.column_tool_tip ?? "",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      //   cellRenderer: (params: ICellRendererParams) => {
      //     console.log("params1", params);
      //     return itemDetails(params);
      //   },
      field: "encounter_type",
      // width: 110,
      minWidth: 110,
      maxWidth: 270,
      flex: 1,
      hide: !column?.lbl_type?.column_visibility,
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
      headerName: column?.lbl_Immunization?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_Immunization?.column_tool_tip ?? "",
      field: "immunization_name",
      // width: 180,
      minWidth: 210,
      maxWidth: 270,
      flex: 1,
      hide: !column?.lbl_Immunization?.column_visibility,
      // cellStyle: { textAlign: "right" },
      // valueFormatter: (params) => Number(params.value).toFixed(2),
    },

    {
      headerName: column?.lbl_seq?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_seq?.column_tool_tip ?? "",
      field: "sequence_number",
      //cellStyle: { textAlign: "right" },
      // width: 80,
      minWidth: 150,
      maxWidth: 200,
      flex: 1,
      hide: !column?.lbl_seq?.column_visibility,
      //valueFormatter: (params) => Number(params.value).toFixed(2),
    },
    {
      headerName: column?.lbl_volume?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_volume?.column_tool_tip ?? "",
      field: "volume",
      // width: 120,
      minWidth: 150,
      maxWidth: 170,
      flex: 1,
      hide: !column?.lbl_volume?.column_visibility,
    },
    {

      headerName: column?.lbl_next_due_date?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_next_due_date?.column_tool_tip ?? "",
      field: "next_due_date",
      // width: 120,
      minWidth: 100,
      maxWidth: 170,
      flex: 1,
      hide: !column?.lbl_next_due_date?.column_visibility,
    },
    {

      headerName: column?.lbl_lot_number?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_lot_number?.column_tool_tip ?? "",
      field: "Lot_number",
      // width: 130,
      minWidth: 150,
      maxWidth: 170,
      flex: 1,
      hide: !column?.lbl_lot_number?.column_visibility,
    },
    {

      headerName: "Dose",
      headerTooltip: "Dose",
      field: "sequence_number",
      // width: 130,
      minWidth: 150,
      maxWidth: 170,
      flex: 1,
    },
    {
      headerName: column?.lbl_company?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_company?.column_tool_tip ?? "",
      field: "company_name",
      // width: 140,
      minWidth: 200,
      maxWidth: 270,
      flex: 1,
      hide: !column?.lbl_company?.column_visibility,
    },

    {
      headerName: column?.lbl_exp_date?.column_display_name_1 ?? "",
      headerTooltip: column?.lbl_exp_date?.column_tool_tip ?? "",
      field: "Expiration_date",
      // width: 120,
      minWidth: 120,
      maxWidth: 170,
      flex: 1,
      hide: !column?.lbl_exp_date?.column_visibility,
    }, {
      headerName: `${"Action"}`,
      field: `IconButton`,
      cellDataType: "IconButton",
      icons: { EditIcon },

      minWidth: 120,
      maxWidth: 150,
      flex: 1,
      // editable: true,
      //cellEditor: InputAG,
      cellRenderer: actionCellRendererMemo,

      //cellRendererFramework,


      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "status_new",

        children: [],


      },




    },
    // {
    //   headerName: "Req. Date.",
    //   field: "req_date",
    //   width: 100,
    // },
  ], [column]);

  React.useEffect(() => {
    setRowData(props?.immunizationRecordLists ?? []);
  }, [props?.immunizationRecordLists]);
  console.log("rowData", rowData);

  return (
    <FormProvider {...formMethods}>

      <Box
        className="ag-theme-balham"
        sx={{ height: "calc(100vh - 230px )" }}
      >
        <AgGridReact
          ref={gridRef}
          rowSelection="single"
          onCellClicked={onCellClicked}
          context={{ onCellClicked }}
          rowData={rowData}
          columnDefs={columnDefs}
          gridOptions={{
            theme: agGridThemeAT,
          }}
        />
      </Box>


    </FormProvider>
  );
};

export default React.memo(Emr_patient_immunizations_details_seg);
Emr_patient_immunizations_details_seg.displayName =
  "Emr_patient_immunizations_details_seg";
