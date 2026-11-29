import * as React from "react";
import {
  Box,
  Chip,
  ChipDelete,
  Grid,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import {
  CellValueChangedEvent,
  ColDef,
  EditableCallbackParams,
  FirstDataRenderedEvent,
  ICellEditorParams,
  ICellRendererParams,
  ValueGetterParams,
} from "ag-grid-community";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { useQuery } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { GetOTspecializationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_specializationsWEB/sym_specializationsWEB";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IAdmissionFormTabDetails } from "./Ihcs_patient_admission_form";
import * as allVs from "@acutech_utils/validationSchema";
import { GetEmployeeGroupWithDetailsEP } from "@acutech_WEP_GLOBAL/EMS/ems_employee_groupWEB/ems_employee_groupWEB";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import { Ispecialization } from "../hcs_ot_booking_confirmation_form/Ihcs_ot_booking_confirmation_form";
import { toast } from "react-toastify";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

type fieldType = "PRIMARY_CONSULT_DEPT" | "PRIMARY_CONSULT";

interface IDoctor {
  employee_id?: number;
  Name?: string;
  provider_type_display_name?: string | null;
  patient_employee_encounter_id?: number;
  is_primary?: boolean;
  employee_code?: string;
  full_name?: string;
}
export interface Idoctorlist {
  reference_id?: string;
  sl_no?: number;
  Status?: boolean;
  employee_id?: number | null;
  specialization_id?: null | number;
  employee_group_id?: null | number;
  sequence_no?: null;
  treatment_from?: Date | string | null;
  treatment_to?: Date | string | null;
  department_id?: number | null;
  patient_employee_encounter_id?: number | null;
  is_primary?: boolean;
  status?: boolean;
  patient_encounter_id?: number;
  doctor: IDoctor[] | null;
  team?: number | null;
  from_date?: Date | string | null;
  to_date?: Date | string | null;
  doctor_option?: IDoctor[] | null;
}
interface IProps {
  doctorlist?: Idoctorlist[];
  patientId?: number;
  handleOnUpadte: () => Promise<string | undefined>;
  ismultidoctor?: boolean;
  tab_multiple_doctor?: IAdmissionFormTabDetails;
  status?: string;
  tab_addmission_details: IAdmissionFormTabDetails | undefined;
  mAdmissionDetails?: IDefaultValue;
  segment_permission?: IPermissionData;
}

const ConsultantNameRenderer = (props: ICellRendererParams) => {
  const teamVal = props.data.team;
  const doctorList = Array.isArray(props.value) ? props.value : [];

  if (!teamVal || doctorList.length === 0) return null;

  const isDisabled = props.context?.updateProperties?.isDisable;
  const handleDelete = (idx: number) => {
    if (isDisabled) return;
    const newList = doctorList.filter((_, i) => i !== idx);
    props.node.setDataValue("doctor", newList);
  };
  return (
    <Stack sx={{ flexDirection: "row", width: "100%", gap: "6px" }}>
      {doctorList.map((x: IDoctor, index: number) => (
        <Chip
          key={index}
          size="sm"
          variant="soft"
          color="primary"
          endDecorator={
            !isDisabled && <ChipDelete onDelete={() => handleDelete(index)} />
          }
        >
          {x.full_name || x.Name || "No Name"}
        </Chip>
      ))}
    </Stack>
  );
};

const defaultValue = (index: number): Idoctorlist => ({
  reference_id: uuidv4(),
  sl_no: index + 1,
  team: null,
  specialization_id: null,
  doctor: null,
  Status: true,
  from_date: new Date(),
  to_date: null,
  patient_employee_encounter_id: null,
  department_id: null,
  is_primary: false,
});

interface IDefaultValue {
  ddl_primary_consultant_department_id?: number;
  ddl_primary_consultant_id?: number;
  specialization_name?: string;
  employee_name?: string;
}

const intialValue: IDefaultValue = {
  ddl_primary_consultant_department_id: 0,
  ddl_primary_consultant_id: 0,
};

const Hcs_patient_multiple_doc_segment = ({
  ref,
  doctorlist,
  patientId,
  handleOnUpadte,
  ismultidoctor,
  tab_multiple_doctor,
  status,
  tab_addmission_details,
  mAdmissionDetails,
  segment_permission,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const columns1 = tab_addmission_details?.columns;
  const gridRef = React.useRef<AgGridReact>(null);
  const UpdateButtonRef = React.useRef(null);
  const columns = tab_multiple_doctor?.columns;
  const ConsultantNameRendererMemo = React.useCallback(
    (props: ICellRendererParams) => ConsultantNameRenderer(props ?? []),
    [],
  );
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [doctorchip, setDoctorChip] = React.useState<{
    value: number | string;
    index: number | undefined | null;
  }>({ value: "", index: undefined });
  const gridStyle = React.useMemo(
    () => ({ height: "20vh", width: "100%" }),
    [],
  );
  const [EmployyeID, setEmployyeID] = React.useState<number | null>(null);

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: intialValue,
  });

  const userPermission = segment_permission?.segment_list?.find(
    (segment) => segment.segment_code === "tab_multiple_doctor",
  );
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.segment_add_allowed ?? false,
      update_allowed: userPermission?.segment_update_allowed ?? false,
      delete_allowed: userPermission?.segment_delete_allowed ?? false,
      print_allowed_allowed: userPermission?.segment_print_allowed ?? false,
      cancel_allowed: userPermission?.segment_cancel_allowed ?? false,
    };
  }, [userPermission]);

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
  const vddl_doctor_department = watch("ddl_primary_consultant_department_id");
  const doctorwatch = watch("ddl_primary_consultant_id");
  const {
    isLoading: isspecializationLoading,
    error: OtspecializationError,
    data: OtspecializationList,
    isFetching: isproceduredepFetching,
  } = useQuery({
    queryKey: ["consultation"],

    queryFn: async () => {
      return await GetOTspecializationsEP("DOC_SPECIALIZATION", "DOC");
    },
  });

  const {
    isLoading: isemployeegroupLoading,
    error: employeegroupError,
    data: employeegroupList,
    isFetching: isemployeegroupFetching,
  } = useQuery({
    queryKey: ["employeegroup"],

    queryFn: async () => {
      return await GetEmployeeGroupWithDetailsEP("EMPLOYEE_GROUP");
    },
  });

  const EmployeeteamID = EmployyeID ? Number(EmployyeID) : 0;
  const TeamData = employeegroupList?.data?.find(
    (x: { employee_group_id: number }) =>
      x.employee_group_id === EmployeeteamID,
  );

  const specilizationID = vddl_doctor_department
    ? Number(vddl_doctor_department)
    : 0;
  const {
    isLoading: isdoctoeLoading,
    error: OtdoctoeError,
    data: employeeList,
    isFetching: isdoctoeFetching,
  } = useQuery({
    queryKey: ["GetDoctorsAgainstSpecialization", specilizationID],
    enabled: specilizationID > 0,
    queryFn: async () => {
      return await GetDoctorsAgainstSpecializationEP("DOC", specilizationID);
    },
  });

  const doctorId = doctorwatch ? Number(doctorwatch) : 0;
  const employee = employeeList?.data?.find(
    (emp: { employee_id: number }) => emp.employee_id === doctorId,
  );
  const Department: {
    department_id: number;
    specialization_id: number;
  } = OtspecializationList?.data?.find(
    (x: { specialization_id: number }) =>
      x.specialization_id === specilizationID,
  );
  const DepartmentID = Department?.department_id;

  // console.log("employeeList1", OtspecializationList, employe);

  const [ListData, setListData] = React.useState<Idoctorlist[]>([
    {
      reference_id: "",
      sl_no: 1,
      team: null,
      specialization_id: null,
      doctor: null,
      Status: true,
      from_date: null,
      to_date: null,
      patient_employee_encounter_id: null,
      department_id: null,
      is_primary: false,
    },
  ]);

  const [rowData, setRowData] = React.useState<Idoctorlist[]>([
    defaultValue(0),
  ]);
  // console.log("employeeList", employee, doctorId, rowData);
  const updateColumnDefs = (newCheckLastDate: string | Date) => {
    const updatedColumnDefs = columnDefs.map((colDef) => {
      if (colDef.field === "to_date") {
        return {
          ...colDef,
          cellRendererParams: {
            ...colDef.cellRendererParams,
            param_data: {
              ...colDef.cellRendererParams.param_data,
              minDate: new Date(newCheckLastDate),
            },
          },
        };
      }
      return colDef;
    });

    setColumnDefs(updatedColumnDefs);
  };

  React.useEffect(() => {
    if (updateProperties?.isCancel) {
      // setListData([{
      //   reference_id: '',
      //   sl_no: 1,
      //   team: null,
      //   department_id: null,
      //   doctor: null,
      //   Status: true,
      //   from_date: null,
      //   to_date: null,
      //   patient_employee_encounter_id: null,
      //   is_primary: false
      // }])
      // setRowData([{
      //   reference_id: '',
      //   sl_no: 1,
      //   team: null,
      //   department_id: null,
      //   doctor: null,
      //   Status: true,
      //   from_date: null,
      //   to_date: null,
      //   patient_employee_encounter_id: null,
      // }])
    }
  }, [updateProperties?.isCancel]);

  React.useEffect(() => {
    if (Number(patientId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [Number(patientId)]);

  React.useEffect(() => {
    if (mAdmissionDetails) {
      const vAdmission = mAdmissionDetails as IDefaultValue;
      reset({
        ddl_primary_consultant_department_id:
          vAdmission?.ddl_primary_consultant_department_id,
        ddl_primary_consultant_id: vAdmission?.ddl_primary_consultant_id,
      });
    }
  }, [mAdmissionDetails]);

  React.useEffect(() => {
    if (!doctorlist?.length) return;

    const formattedData = doctorlist.map((entry, i) => {
      const docsArr = Array.isArray(entry.doctor) ? entry.doctor : [];
      const transformedDocs = docsArr.map((doc) => ({
        ...doc,
        full_name: doc.Name || doc.full_name || "",
        // full_name: doc.Name || '',
      }));

      return {
        sl_no: i + 1,
        specialization_id: entry.specialization_id,
        team: entry.team,
        doctor: transformedDocs,
        from_date: entry.treatment_from,
        to_date: entry.treatment_to,
        Status: entry.status,
        department_id: entry.department_id,
        is_primary: transformedDocs[0]?.is_primary || false,
        patient_employee_encounter_id:
          transformedDocs[0]?.patient_employee_encounter_id || null,
        doctor_option: transformedDocs,
      };
    });
    const withDefault = [...formattedData, defaultValue(formattedData.length)];

    setRowData(withDefault);
    // setRowData(formattedData);
    // setRowData((prev) => [...prev, defaultValue(prev.length)]);
  }, [doctorlist]);

  React.useEffect(() => {
    const { value: teamValue, index } = doctorchip;

    const updateChipDoctor = () => {
      const employeeList = TeamData?.employee_list ?? [];

      const mappedDoctors = employeeList.map(
        (emp: { Name: string; full_name: string }) => ({
          ...emp,
          full_name: emp?.Name || emp?.full_name || "No Name",
        }),
      );

      setRowData((prev) => {
        const next = [...prev];
        if (index != null && index >= 0) {
          next[index] = {
            ...next[index],
            doctor: mappedDoctors,
            from_date: new Date(),
            is_primary: false,
          };
        }
        return next;
      });

      setTimeout(() => {
        const rowNode = gridRef.current?.api?.getDisplayedRowAtIndex(
          index ?? 0,
        );
        if (rowNode) {
          gridRef.current?.api.refreshCells({
            rowNodes: [rowNode],
            columns: ["doctor"],
            force: true,
          });
        }
      }, 0);
    };

    // const updateSpecializationDoctor = () => {
    //   setRowData((prevState) => {
    //     const updated = [...prevState];
    //     const lastIndex = updated.length - 1;

    //     const doctorOption = [employee];

    //     updated[lastIndex] = {
    //       ...updated[lastIndex],
    //       department_id: Number(DepartmentID) ?? null,
    //       specialization_id: Number(specilizationID) ?? null,
    //       doctor_option: doctorOption,
    //       doctor: {
    //         ...employee,
    //         full_name: employee?.Name || employee?.full_name || 'No Name'
    //       },
    //       from_date: new Date(),
    //       is_primary: true
    //     };

    //     return updated;
    //   });

    //   setTimeout(() => {
    //     let lastIndex = -1;
    //     // const lastIndex = gridRef?.current?.api?.getDisplayedRowCount() - 1;
    //     if (gridRef.current?.api) {
    //       lastIndex = gridRef.current.api.getDisplayedRowCount() - 1;
    //     }
    //     const rowNode = gridRef?.current?.api.getDisplayedRowAtIndex(lastIndex ?? 0);
    //     if (rowNode) {
    //       gridRef?.current?.api.refreshCells({
    //         rowNodes: [rowNode],
    //         columns: ['doctor'],
    //         force: true
    //       });
    //     }
    //   }, 100);

    //   setRowData(prev => [...prev, defaultValue(prev.length)]);
    // };
    const updateSpecializationDoctor = () => {
      setRowData((prev) => {
        const updated = [...prev];

        const firstRow = updated[0];
        const isFirstTimeFill =
          !firstRow?.specialization_id && !firstRow?.doctor;

        // ✅ ALWAYS update FIRST ROW
        updated[0] = {
          ...updated[0],
          department_id: Number(DepartmentID) ?? null,
          specialization_id: Number(specilizationID) ?? null,
          doctor_option: [employee],
          doctor: {
            ...employee,
            full_name: employee?.Name || employee?.full_name || "No Name",
          },
          from_date: new Date(),
          is_primary: true,
        };

        // ✅ ONLY FIRST TIME → add second row
        if (isFirstTimeFill) {
          updated.push(defaultValue(updated.length));
        }

        return updated;
      });

      setTimeout(() => {
        const rowNode = gridRef.current?.api?.getDisplayedRowAtIndex(0);
        if (rowNode) {
          gridRef.current?.api.refreshCells({
            rowNodes: [rowNode],
            columns: ["doctor"],
            force: true,
          });
        }
      }, 0);
    };

    // Case 1: Team selected (chip bind)
    if (teamValue != null && index != null) {
      updateChipDoctor();
    }

    // Case 2: Specialization + employee selected and patientId is 0
    else if (specilizationID && employee && patientId === 0) {
      updateSpecializationDoctor();
    }
  }, [
    doctorchip,
    specilizationID,
    employee,
    DepartmentID,
    patientId,
    TeamData,
    gridRef,
  ]);

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${columns?.lbl_sl_no?.column_display_name_1}`,
      field: "sl_no",
      width: 70,
      // editable: Boolean(!updateProperties?.isDisable),
      valueGetter: (params: ValueGetterParams<unknown>) =>
        params.node!.rowIndex! + 1,
      checkboxSelection: true,
      pinned: "left",
      hide: !columns?.lbl_sl_no?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_department_name?.column_display_name_1}`,
      field: "specialization_id",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      // editable: Boolean(!updateProperties?.isDisable),
      cellEditorParams: {
        children: [],
      },
      cellRendererParams: {
        child_option: "doctor_option",
        labelSelector: "specialization_name",
        valueSelector: "specialization_id",
        default_value: "specialization_id",
      },
      width: 200,
      onCellValueChanged: async (params) => {
        const childOptionSeletor =
          params.colDef.cellRendererParams?.child_option;
        const specializationID = params.data?.specialization_id;
        if (!specializationID) return;
        const doctorData = await GetDoctorsAgainstSpecializationEP(
          "DOC",
          specializationID,
        );
        if (!doctorData?.data) return;
        params.data[childOptionSeletor] = doctorData?.data;
        if (params?.node) {
          params.node.setDataValue("doctor", null);

          // Refresh specific cell
          gridRef.current?.api.refreshCells({
            rowNodes: [params.node],
            columns: ["doctor"],
            force: true,
          });
        }
        const rowIndex = params?.node?.rowIndex ?? 0;
        // ! comment On 28/jan/2026
        // setRowData((prev) => [...prev, defaultValue(prev.length)]);
        // !-----------------------
      },
      cellEditorSelector: () => {
        return {
          component: SelectAG,
          params: {
            labelSelector: "specialization_name",
            valueSelector: "specialization_id",
          },
        };
      },
      hide: !columns?.lbl_department_name?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_team?.column_display_name_1}`,
      field: "team",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      // editable: Boolean(!updateProperties?.isDisable),
      cellEditorParams: {
        children: [],
      },
      width: 200,
      cellRendererParams: {
        labelSelector: "employee_group_display_name",
        valueSelector: "employee_group_id",
        default_value: "team",
      },
      onCellValueChanged: (evt) => {
        const rowIndex = evt?.node?.rowIndex;
        const teamValue = evt?.data?.team;
        setDoctorChip({ value: teamValue, index: rowIndex });
        setEmployyeID(teamValue);
      },
      cellEditorSelector: () => {
        return {
          component: SelectAG,
          params: {
            labelSelector: "employee_group_display_name",
            valueSelector: "employee_group_id",
          },
        };
      },
      hide: !columns?.lbl_team?.column_visibility,
    },
    {
      headerName: "Doctor",
      field: "doctor",
      width: 250,
      editable: (params) => {
        const teamValue = params?.data?.team;
        return !teamValue || Number(teamValue) <= 0;
      },

      cellRenderer: (params: ICellRendererParams) => {
        debugger;
        const teamValue = params?.data?.team;
        console.log("doctorList11", params);

        if (!teamValue || Number(teamValue) <= 0) {
          return AutoCompleteCellRender(params);
        } else {
          return ConsultantNameRendererMemo(params);
        }
      },
      cellEditorSelector: (params) => {
        const doctorOptions = params?.data?.doctor_option || [];
        return {
          component: AutoCompleteAG,
          params: {
            children: doctorOptions,
            labelSelector: "Name",
            valueSelector: "Id",
            default_value: "doctor",
          },
        };
      },

      cellEditor: AutoCompleteAG,

      cellRendererParams: {
        child_option: "doctor_option",
        labelSelector: "Name",
        valueSelector: "Id",
        default_value: "doctor",
      },
      cellEditorParams: (params: ICellEditorParams) => {
        const childOptionSelector =
          params.colDef.cellRendererParams?.child_option;
        const doctorOptions = params.data?.[childOptionSelector] ?? [];

        console.log("AutoCompleteAG doctor options:", doctorOptions);

        return {
          children: doctorOptions,
          labelSelector: "Name",
          valueSelector: "Id",
          default_value: "doctor",
          key: doctorOptions.length + "-" + (params.data?.doctor?.Id ?? ""),
        };
      },
    },
    {
      headerName: `${columns?.lbl_from_date?.column_display_name_1}`,
      field: "from_date",
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      // editable: Boolean(!updateProperties?.isDisable),
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellDataType: "from_date",
      cellRendererParams: {
        default_value: "from_date",
        pickerMode: "DATETIME",
        param_data: {
          maxDate: null,
        },
      },

      cellEditorParams: {
        children: [],
      },
      width: 200,
      hide: !columns?.lbl_from_date?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_to_date?.column_display_name_1}`,
      field: "to_date",
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      // editable: Boolean(!updateProperties?.isDisable),
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellDataType: "to_date",
      cellRendererParams: {
        default_value: "to_date",
        pickerMode: "DATETIME",
        param_data: {
          maxDate: null,
        },
      },
      cellEditorParams: {
        children: [],
      },
      width: 200,
      hide: !columns?.lbl_to_date?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_status?.column_display_name_1}`,
      field: "Status",
      cellEditor: SwitchAG,
      cellRenderer: SwitchRender,
      // editable: Boolean(!updateProperties?.isDisable),
      width: 150,
      cellStyle: { paddingLeft: "2px" },
      cellRendererParams: {
        default_value: "Status",
      },
      hide: !columns?.lbl_status?.column_visibility,
    },
  ]);

  React.useEffect(() => {
    const editable = !updateProperties?.isDisable;

    const updatedDefs = columnDefs.map((col) => {
      if (col.field === "doctor") {
        return {
          ...col,
          editable: (params: EditableCallbackParams<Idoctorlist>) => {
            const teamValue = params?.data?.team;
            return editable && (!teamValue || Number(teamValue) <= 0);
          },
        };
      }
      return {
        ...col,
        editable,
      };
    });

    setColumnDefs(updatedDefs);
  }, [updateProperties]);

  React.useEffect(() => {
    if (OtspecializationList?.data) {
      setColumnDefs((prev) => {
        const newColumnDefs = [...prev];
        if (newColumnDefs[1]?.cellEditorParams) {
          newColumnDefs[1].cellEditorParams.children =
            OtspecializationList?.data;
        }
        return newColumnDefs;
      });
    }
    if (employeegroupList?.data) {
      const teamOptions = [
        { employee_group_display_name: "--Select--", employee_group_id: null },
        ...employeegroupList.data,
      ];

      setColumnDefs((prev) => {
        const newColumnDefs = [...prev];
        if (newColumnDefs[2].cellEditorParams) {
          newColumnDefs[2].cellEditorParams.children = teamOptions;
        }
        return newColumnDefs;
      });
    }
  }, [OtspecializationList?.data, employeegroupList?.data]);
  // ! comment On 28/jan/2026-------------------------
  // const onCellValueChanged = (
  //   event: FirstDataRenderedEvent | CellValueChangedEvent
  // ) => {
  //   let prevRowData: Idoctorlist[] = [];
  //   event.api.forEachNode((node: { data: Idoctorlist }, index: number) =>
  //     prevRowData.push(node.data)
  //   );
  //   const currentindex = (event as CellValueChangedEvent)?.rowIndex as number;
  //   const lastRowIndex = prevRowData.length - 2;
  //   const lastRow = prevRowData[lastRowIndex];

  //   if (prevRowData[currentindex]) {
  //     const currentRow = prevRowData[currentindex];
  //   }
  // };
  // !-----------------------------------------------
  const onCellValueChanged = (event: CellValueChangedEvent) => {
    const api = event.api;
    const rowIndex = event.node.rowIndex ?? 0;

    const rowData: Idoctorlist[] = [];
    api.forEachNode((node) => rowData.push(node.data));

    const isLastRow = rowIndex === rowData.length - 1;
    const currentRow = rowData[rowIndex];

    const isRowFilled =
      currentRow?.specialization_id ||
      currentRow?.team ||
      (Array.isArray(currentRow?.doctor) && currentRow.doctor.length > 0) ||
      currentRow?.doctor;

    // ✅ ADD NEW ROW ONLY IF:
    // 1️⃣ user edited LAST ROW
    // 2️⃣ row is filled
    if (isLastRow && isRowFilled) {
      api.applyTransaction({
        add: [defaultValue(rowData.length)],
      });
    }
  };

  const handleOnUpdateClick = async () => {
    let valid = true;
    if (valid) {
      let action = await handleOnUpadte();
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: action === "success" ? "success" : "",
        // isAction: (action)?.toString() ?? ""
      }));
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
  };

  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };

  React.useImperativeHandle(
    ref,
    () => ({
      getPrimaryData: async () => {
        let isValidated = true;
        let params: IDefaultValue = intialValue;
        await handleSubmit(
          (param: IDefaultValue) => {
            // params = param
            params = { ...param };
          },
          (param: FieldErrors<IDefaultValue>) => {
            isValidated = false;
            const fieldError = (Object.keys(
              param,
            )[0] as unknown) as IDefaultValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IDefaultValue
            >;
            toast.error(param[eProperty]?.message);
          },
        )();
        return { isValidated, params };
      },
      async getData() {
        ListData.splice(0, ListData.length);

        const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
        gridRef.current?.api.stopEditing();

        selectedNodes?.forEach((node) => {
          const doctorList = Array.isArray(node.data.doctor)
            ? node.data.doctor
            : [node.data.doctor];

          const updatedDoctors = doctorList.map((doc: IDoctor) => ({
            ...doc,
            from_date: node.data.from_date,
            is_primary: doc?.is_primary ?? false,
            patient_employee_encounter_id:
              doc?.patient_employee_encounter_id ?? 0,
            full_name: doc?.Name || doc?.full_name || "",
          }));

          ListData.push({
            reference_id: uuidv4(),
            team: node.data.team ?? null,
            department_id: node.data.department_id ?? null,
            doctor: updatedDoctors,
            Status: node.data.Status ?? true,
            from_date: node.data.from_date ?? null,
            to_date: node.data.to_date ?? null,
            patient_employee_encounter_id:
              node.data.patient_employee_encounter_id ?? 0,
            specialization_id: node.data.specialization_id ?? 0,
            is_primary: node.data.is_primary ?? false,
          });
        });

        setListData(ListData);
        return ListData;
      },
      async clearAll() {
        setListData([
          {
            reference_id: "",
            sl_no: 1,
            team: null,
            specialization_id: null,
            doctor: null,
            Status: true,
            from_date: null,
            to_date: null,
            patient_employee_encounter_id: null,
            department_id: null,
          },
        ]);
        setRowData([
          {
            reference_id: "",
            sl_no: 1,
            team: null,
            specialization_id: null,
            doctor: null,
            Status: true,
            from_date: null,
            to_date: null,
            patient_employee_encounter_id: null,
          },
        ]);
        return ListData;
      },
    }),
    [gridRef],
  );

  const fieldValidations = React.useCallback(
    (flag: fieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "PRIMARY_CONSULT_DEPT": {
          return columns1?.ddl_primary_consultant_department_id
            ?.column_visibility &&
            columns1?.ddl_primary_consultant_department_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_display_name_1,
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "PRIMARY_CONSULT": {
          return columns1?.ddl_primary_consultant_id?.column_visibility &&
            columns1?.ddl_primary_consultant_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns1?.ddl_primary_consultant_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns1?.ddl_primary_consultant_id?.column_display_name_1,
                  columns1?.ddl_primary_consultant_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        default: {
          defaultReturn;
        }
      }
    },
    [columns1],
  );
  const isViewAllowed = React.useMemo(() => {
    const segmentList = segment_permission?.segment_list || [];

    const allowedSegment = segmentList.find(
      (segment) => segment.segment_code === "tab_multiple_doctor",
    );

    return allowedSegment;
  }, [segment_permission]);
  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={tab_multiple_doctor?.tab_display_name_1}
        subtitle={
          mAdmissionDetails?.employee_name ? (
            <Typography>
              <Tooltip arrow title={"Primary Consultant"}>
                <span>
                  {mAdmissionDetails?.employee_name}(
                  {mAdmissionDetails?.specialization_name})
                </span>
              </Tooltip>
            </Typography>
          ) : null
        }
        expanded={Number(patientId) > 0 ? false : true}
        toolbar={
          <Stack about={"accordionToolbarContainer"}>
            {status !== "Cancelled" && status !== "Released" && (
              <UpdateButtonContainer
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                id={Number(patientId)}
                P_ButtonSet={{
                  isUpdateVisible: getPermission?.update_allowed ?? false,
                  isEditVisible: getPermission?.add_allowed ? true : false,
                  isCancelVisible: getPermission?.cancel_allowed ?? false,

                  isUpdateLoading: ismultidoctor,
                  // isEditLoading: false,
                  // isCancelLoading: false,
                }}
                is_Disable={segmentDisable}
                is_Valid={{
                  valid: validProperties?.isValid,
                  action: validProperties?.isAction,
                }}
                ref={UpdateButtonRef}
              ></UpdateButtonContainer>
            )}
          </Stack>
        }
      >
        <Grid container spacing={0.3}>
          {columns1?.ddl_primary_consultant_department_id
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={4}
              // sx={{ order: columns1?.dt_admission_date_time?.column_sequence_no }}
            >
              <SelectRF
                label={
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_display_name_1
                }
                placeholder={
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_place_holder
                }
                title={
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_tool_tip
                }
                rules={fieldValidations("PRIMARY_CONSULT_DEPT")}
                isRequired={
                  columns1?.ddl_primary_consultant_department_id
                    ?.column_not_null
                }
                autoComplete="off"
                disabled={updateProperties?.isDisable}
                name="ddl_primary_consultant_department_id"
              >
                {OtspecializationList?.data?.map((data: Ispecialization) => (
                  <Option
                    key={data.specialization_id}
                    value={data.specialization_id}
                  >
                    {data.specialization_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}

          {columns1?.ddl_primary_consultant_id?.column_visibility && (
            <Grid
              xs={12}
              sm={8}
              // sx={{ order: columns1?.dt_admission_date_time?.column_sequence_no }}
            >
              <SelectRF
                label={
                  columns1?.ddl_primary_consultant_id?.column_display_name_1
                }
                placeholder={
                  columns1?.ddl_primary_consultant_id?.column_place_holder
                }
                title={columns1?.ddl_primary_consultant_id?.column_tool_tip}
                rules={fieldValidations("PRIMARY_CONSULT")}
                disabled={updateProperties?.isDisable}
                isRequired={
                  columns1?.ddl_primary_consultant_id?.column_not_null
                }
                autoComplete="off"
                name="ddl_primary_consultant_id"
              >
                {employeeList?.data?.map(
                  (data: { employee_id: number; Name: string }) => (
                    <Option key={data.employee_id} value={data.employee_id}>
                      {data.Name}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {/* comment On 28/jan/2025 */}
          {/* <Grid sm={12} xs={12} md={12}
          >
            <Box sx={gridStyle}>
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                rowSelection={"multiple"}
                gridOptions={{
                  theme: agGridThemeAT
                }}
                singleClickEdit
                context={{ updateProperties }}
                onCellValueChanged={onCellValueChanged}
              // ! comment On 28/jan/2026
              // onFirstDataRendered={onCellValueChanged}
              />
            </Box>
          </Grid> */}
        </Grid>
      </LayoutSet2>
    </FormProvider>
  );
};
export default Hcs_patient_multiple_doc_segment;
