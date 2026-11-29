import * as React from "react";
import { AgGridReact } from "ag-grid-react";
import { Avatar, Box, Checkbox, Stack, Tooltip, Typography } from "@mui/joy";
import {
  ColDef,
  ICellEditorParams,
  ICellRendererParams,
  IRowNode,
  NewValueParams,
} from "ag-grid-community";
import { IGetPatientSearchForResearchEP } from "@acutech_WEP_FORMS/EMR/emr_patient_researchWEB/Iemr_patient_researchWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { useQuery } from "@tanstack/react-query";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { format, parseISO } from "date-fns";
import { GlobalDateFormat } from "@acutech_utils/appConstants";
import { IReTableColDetails } from "./Iemr_patient_research_entry";

const patientDetailsRenderer = (props: ICellRendererParams) => {
  const patient = props?.data;

  return (
    <Tooltip title={patient?.patient_name} arrow>
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          marginTop: "2px",
        }}
      >
        <Avatar
          aria-label="Avatar"
          sx={{
            background: "#556cd6 ",
            width: 22,
            height: 22,
            mt: "2px",
            fontSize: "0.7rem",
            padding: "5px",
            color: "white",
          }}
        >
          {patient?.avatar ? patient?.avatar : ""}
        </Avatar>
        <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
          <Typography
            color="danger"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem" },
              fontWeight: "bold",
            }}
            lineHeight={1}
          >
            {patient?.patient_name}
          </Typography>

          <Box lineHeight={0.5}>
            <Typography
              color="danger"
              lineHeight={0.5}
              level="title-md"
              sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
            >
              {/* {"UHID # : "}
              {patient?.ssn} */}
              {/* {" | "} */}
              {patient?.gender && patient?.gender !== ""
                ? patient?.gender[0].toUpperCase()
                : ""}
              {" | "}
              {patient?.age ?? ""}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Tooltip>
  );
};
interface IProps {
  researchList: IGetPatientSearchForResearchEP[] | undefined;
  isLoading: boolean;
  columns?: IReTableColDetails | undefined;
  onHandleSelectedCount?: (selectedCount: number) => void;
  pEntryDate?: Date;
}

const Emr_patient_research_entry_ag_grid = ({
  researchList,
  isLoading = false,
  columns,
  onHandleSelectedCount,
  ref,
  pEntryDate = new Date(),
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact<IGetPatientSearchForResearchEP>>(
    null
  );

  console.log("pEntryDate-", pEntryDate);

  const [rowData, setRowData] = React.useState<
    IGetPatientSearchForResearchEP[]
  >();

  React.useEffect(() => {
    setRowData(researchList ?? []);
  }, [researchList]);

  const getDoctorsByDepartment = React.useCallback(async (deptId: number) => {
  if (!deptId) return [];

  console.log("getDoctorsByDepartment--",rowData);
  

  const res = await GetEmployeesAgainstEmpTypeEP(
    0,
    "",
    0,
    "DOC",
    Number(deptId),
    "",
    "RESEARCH_EMPLOYEES",
    true,
    5,
    1
  );

  return res?.data ?? [];
}, []);

  React.useEffect(() => {
    const loadDoctors = async () => {
      if (!researchList) return;

      const updated = await Promise.all(
        researchList.map(async (row) => {
          if (row.last_department_id) {
            const doctors = await getDoctorsByDepartment(
              row.last_department_id
            );

            return {
              ...row,
              doctor_option: doctors,
              doctor_id: doctors.length > 0 ? doctors[0].doctor_id : null, // ✅ FIX
            };
          }
          return row;
        })
      );

      setRowData(updated);
    };

  loadDoctors();
}, [researchList, getDoctorsByDepartment]);

  const [columnDefs, setColumnDefs] = React.useState<
    ColDef<IGetPatientSearchForResearchEP>[]
  >([
    {
      headerName: columns?.lbl_sl_no?.column_display_name_1,
      headerTooltip: columns?.lbl_sl_no?.column_display_name_1,
      hide: !columns?.lbl_sl_no?.column_visibility,
      maxWidth: 65,
      pinned: true,
      cellStyle: {
        textAlign: "center",
        overflow: "hidden",
      },
      valueGetter: (params) => Number(params.node?.rowIndex ?? 0) + 1,
    },
    {
      headerName: columns?.lbl_uhid_no?.column_display_name_1,
      headerTooltip: columns?.lbl_uhid_no?.column_display_name_1,
      hide: !columns?.lbl_uhid_no?.column_visibility,
      field: "ssn",
      width: 75,
      cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "center" },
      spanRows: true,
      valueGetter: (params: any) => {
        return params?.data?.ssn;
      },
      pinned: true,
    },
    {
      headerName: "",
      field: "is_selected",
      width: 40,
      pinned: "left",
      resizable: false,
      suppressMovable: true,
      headerCheckboxSelection: false,
      cellRenderer: (params: ICellRendererParams) => {
        const ssn = String(params.data?.ssn ?? "");
        const api = params.api;
        let hasDisabledRow = false;

        api.forEachNode((node) => {
          if (node.data?.ssn === ssn && node.data?.is_disable === 1) {
            hasDisabledRow = true;
          }
        });
        if (hasDisabledRow) {
          return null;
        }
        const entryDate = format(pEntryDate, "yyyy-MM-dd");
        const billingDate = params?.data?.billing_date
          ? format(parseISO(params.data.billing_date), "yyyy-MM-dd")
          : null;

        const onHandleChangeCheckBox = (e: any) => {
          const api = params.api;
          const checked = Boolean(e.target.checked);

          if (!api) return;

          const nodeId = params.node.id;
          const selectedSSN = params.data?.ssn;

          api.forEachNode((node) => {
            if (
              node.id !== nodeId &&
              node.data?.ssn === selectedSSN &&
              node.isSelected()
            ) {
              node.setSelected(false);
              node.setDataValue("is_selected", false);
            }
          });

          params.node.setSelected(checked);
          params.node.setDataValue("is_selected", checked);

          const finalSelected = api.getSelectedNodes();
          const uniqueSSNs = new Set(finalSelected.map((n) => n.data?.ssn));
          onHandleSelectedCount?.(uniqueSSNs.size);
        };

        if (entryDate === billingDate) {
          console.log("cellRenderer-", entryDate, "--", billingDate);

          return (
            <Tooltip title="You can't check as enter date and bill date is same.">
              <Checkbox
                checked={Boolean(params.value)}
                disabled={true}
              ></Checkbox>
            </Tooltip>
          );
        } else {
          return (
            <Checkbox
              size="sm"
              checked={Boolean(params.value)}
              onChange={onHandleChangeCheckBox}
              sx={{
                border: "2px solid",
                borderColor: params.value
                  ? "primary.500"
                  : "neutral.outlinedBorder",
                borderRadius: "sm",
                "&:hover": {
                  borderColor: "primary.700",
                },
              }}
            ></Checkbox>
          );
        }
      },
    },
    {
      headerName: columns?.lbl_patient_details?.column_display_name_1,
      headerTooltip: columns?.lbl_patient_details?.column_display_name_1,
      hide: !columns?.lbl_patient_details?.column_visibility,
      width: 220,
      cellRenderer: (params: ICellRendererParams) => {
        return patientDetailsRenderer(params);
      },
    },
    {
      headerName: columns?.lbl_billing_date?.column_display_name_1,
      headerTooltip: columns?.lbl_billing_date?.column_display_name_1,
      hide: !columns?.lbl_billing_date?.column_visibility,
      field: "billing_date",
      width: 100,
      valueFormatter: (params) => {
        if (!params.value) return "";
        try {
          return format(parseISO(params.value), GlobalDateFormat());
        } catch {
          return params.value;
        }
      },
    },
    {
      headerName: columns?.lbl_department_name?.column_display_name_1,
      headerTooltip: columns?.lbl_department_name?.column_display_name_1,
      hide: !columns?.lbl_department_name?.column_visibility,
      field: "department_name",
      width: 140,
    },
    {
      headerName: columns?.lbl_patient_registration_date?.column_display_name_1,
      headerTooltip:
        columns?.lbl_patient_registration_date?.column_display_name_1,
      hide: !columns?.lbl_patient_registration_date?.column_visibility,
      field: "patient_registration_date",
      width: 100,
      valueFormatter: (params) => {
        if (!params.value) return "";
        try {
          return format(parseISO(params.value), GlobalDateFormat());
        } catch {
          return params.value;
        }
      },
    },
    // {
    //   headerName: columns?.lbl_total_revisit?.column_display_name_1,
    //   headerTooltip: columns?.lbl_total_revisit?.column_display_name_1,
    //   hide: !columns?.lbl_total_revisit?.column_visibility,
    //   field: "total_revisit",
    //   width: 80,
    //   cellStyle: {
    //     display: "flex",
    //     justifyContent: "center",
    //     alignItems: "center",
    //   },
    // },
    {
      headerName: columns?.lbl_last_department_id?.column_display_name_1,
      headerTooltip: columns?.lbl_last_department_id?.column_display_name_1,
      hide: !columns?.lbl_last_department_id?.column_visibility,
      field: "last_department_id",
      width: 160,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      editable: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "department_name",
        valueSelector: "department_id",
        default_value: "last_department_id",
        children: [],
        child_option: "doctor_option",
      },
      onCellValueChanged: async (
        params: NewValueParams<any> & {
          colDef: {
            cellRendererParams?: {
              child_option?: string;
            };
          };
        }
      ) => {

        const childOptionSeletor =
          params.colDef.cellRendererParams?.child_option;
        const selectedId = params.newValue;

        if (selectedId && childOptionSeletor) {

          const empList = await getDoctorsByDepartment(Number(selectedId));

          // Update data
          params.data[childOptionSeletor] = empList ?? [];

          if (params?.node) {
            params.node.setDataValue("doctor_id", null);

            // Refresh specific cell
            gridRef.current?.api.refreshCells({
              rowNodes: [params.node as IRowNode],
              columns: ["doctor_id"],
              force: true,
            });
          }
        }
      },
    },
    {
      headerName: columns?.lbl_doctor_id?.column_display_name_1,
      headerTooltip: columns?.lbl_doctor_id?.column_display_name_1,
      hide: !columns?.lbl_doctor_id?.column_visibility,
      field: "doctor_id",
      width: 160,
      editable: true,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorParams: (params: ICellEditorParams) => {
        const childOptionSeletor =
          params.colDef.cellRendererParams?.child_option;

        if (childOptionSeletor && childOptionSeletor !== "") {
          return {
            children: params.data?.[childOptionSeletor] ?? [],
          };
        }
      },
      cellRendererParams: {
        child_option: "doctor_option",
        labelSelector: "employee_name",
        valueSelector: "doctor_id",
        default_value: "doctor_id",
        children: [],
      },
            onCellValueChanged: async (
        params: NewValueParams<any> & {
          colDef: {
            cellRendererParams?: {
              child_option?: string;
            };
          };
        }
      ) => {
        gridRef.current?.api.stopEditing();
      },
    },
    {
      headerName: columns?.lbl_source?.column_display_name_1,
      headerTooltip: columns?.lbl_source?.column_display_name_1,
      hide: !columns?.lbl_source?.column_visibility,
      field: "patient_source",
      width: 80,
    },
    {
      headerName: columns?.lbl_is_visit_charge?.column_display_name_1,
      headerTooltip: columns?.lbl_is_visit_charge?.column_display_name_1,
      hide: !columns?.lbl_is_visit_charge?.column_visibility,
      field: "is_visit_charge",
      width: 100,
      valueGetter: () => "N/A",
      cellStyle: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
  ]);

  const { data: departmentList } = useQuery({
    queryKey: ["billCategoryList", "department"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const jsonFilter = {
        flag: "RESEARCH_DEPARTMENT",
      };
      const res = await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    if (departmentList) {
      setColumnDefs((prev) => {
        const updated = [...prev];
        updated[7] = {
          ...updated[7],
          cellEditorParams: {
            ...(updated[7].cellEditorParams || {}),
            children: departmentList,
          },
          cellRendererParams: {
            ...(updated[7].cellRendererParams || {}),
            children: [],
          },
        };
        return updated;
      });
    }
  }, [departmentList]);

  const getSelectedRow = React.useCallback(async () => {
    const selectedRows:
      | IGetPatientSearchForResearchEP[]
      | undefined = gridRef.current?.api.getSelectedRows();

    return selectedRows;
  }, [gridRef.current]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        gridRef.current?.api.stopEditing();
       const data = await getSelectedRow();       
       return data;
      },
    }),
    [getSelectedRow]
  );
  const enableCellSpan = true;

  const onSelectionChanged = () => {
    const api = gridRef.current?.api;
    if (!api) return;
    const selectedRows = gridRef.current?.api.getSelectedRows();
    onHandleSelectedCount && onHandleSelectedCount(selectedRows?.length ?? 0);
  };

  return (
    <Box
      className="ag-theme-balham"
      id="medicineGrid"
      sx={{
        width: "100%",
        height: "calc(100vh - 155px)",
      }}
    >
      <AgGridReact<IGetPatientSearchForResearchEP>
        ref={gridRef}
        rowData={rowData ?? []}
        columnDefs={columnDefs}
        rowSelection={"multiple"}
        defaultColDef={{
          resizable: true,
          wrapHeaderText: true,
          autoHeaderHeight: true,
        }}
        gridOptions={{
          theme: agGridThemeAT,
          rowSelection: {
            mode: "multiRow",
            enableClickSelection: false,
          },
        }}
        loading={isLoading}
        singleClickEdit={true}
        onSelectionChanged={onSelectionChanged}
        getRowId={(params) =>
          `${params.data?.ref_billing_header_id}_${params.data?.patient_id}_${params.data?.billing_line_id}_${params.data?.prescription_detail_id}`
        }
        enableCellSpan={enableCellSpan}
        suppressRowClickSelection={true}
      />
    </Box>
  );
};

export default React.memo(Emr_patient_research_entry_ag_grid);
Emr_patient_research_entry_ag_grid.displayName =
  "Emr_patient_research_entry_ag_grid";