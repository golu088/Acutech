"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Box, Chip, ChipDelete, Grid, Stack } from "@mui/joy";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import {
  CellValueChangedEvent,
  ColDef,
  FirstDataRenderedEvent,
  ICellRendererParams,
} from "ag-grid-community";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useQuery } from "@tanstack/react-query";
import { GetOTspecializationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_specializationsWEB/sym_specializationsWEB";
import { GetEmployeeGroupWithDetailsEP } from "@acutech_WEP_GLOBAL/EMS/ems_employee_groupWEB/ems_employee_groupWEB";
import { IMuiltiList } from "./Iemr_patient_casualty_sec";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import { IDoctorSpecilization } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/Ifds_doctors_specializationsWEB";
import { v4 as uuidv4 } from "uuid";
import { buttonCodes } from "@acutech_CONTAINTER/UpdateButtonContainer";
import { IMultiDoctorColumnDetails } from "./Iemr_patient_casualty_section";
ModuleRegistry.registerModules([AllCommunityModule]);

interface Idoctorlist {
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
  doctor: IDoctorSpecilization;
}
const ConsultantNameRenderer = (props: ICellRendererParams) => {
  const initialDoctorList = props?.value || [];
  const [doctorList, setDoctorList] = React.useState(initialDoctorList);

  const handleDelete = (index: number) => {
    const newList = doctorList.filter((_: any, i: number) => i !== index);
    setDoctorList(newList);
    // props.node.setDataValue('doctor', newList);
  };

  return (
    <Stack
      sx={{
        flexDirection: "row",
        width: "100%",
        gap: "6px",
      }}
    >
      {doctorList &&
        doctorList.map((x: { full_name: string }, index: number) => (
          <Chip
            key={index}
            size="sm"
            variant="soft"
            color="primary"
            endDecorator={<ChipDelete onDelete={() => handleDelete(index)} />}
          >
            {x.full_name}
          </Chip>
        ))}
    </Stack>
  );
};
const defaultValue = {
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
  is_primary: true,
};
interface IProps {
  doctorlist?: Idoctorlist[];
  patientId?: number;
  patient_detail?: number;
  specilization?: Number;
  employe?: IDoctorSpecilization;
  depart?: Number;
  tab_select_multiple_doctor?: IMultiDoctorColumnDetails;
}
const Emr_patient_casualty_doctor_seg = ({
  ref,
  doctorlist,
  patientId,
  patient_detail,
  specilization,
  employe,
  depart,
  tab_select_multiple_doctor,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact>(null);
  const [rowData, setRowData] = React.useState<IMuiltiList[]>([defaultValue]);
  const UpdateButtonRef = React.useRef(null);
  const ConsultantNameRendererMemo = React.useCallback(
    (props: ICellRendererParams) => ConsultantNameRenderer(props ?? []),
    []
  );

  const [doctorchip, setDoctorChip] = React.useState<{
    value: any;
    index: number | undefined | null;
  }>({ value: "", index: undefined });

  const [selectedDepartmentName, setSelectedDepartmentName] = React.useState<
    number | null
  >(null);
  const [EmployyeID, setEmployyeID] = React.useState<number | null>(null);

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
  const columns = tab_select_multiple_doctor;
  const departmentID = selectedDepartmentName
    ? Number(selectedDepartmentName)
    : 0;
  const Specilization: {
    department_id: number;
    specialization_id: number;
  } = OtspecializationList?.data?.find(
    (x: { department_id: number }) => x.department_id === departmentID
  );
  const specilizationID = Specilization?.specialization_id;
  const EmployeeteamID = EmployyeID ? Number(EmployyeID) : 0;
  const TeamData = employeegroupList?.data?.find(
    (x: { employee_group_id: number }) => x.employee_group_id === EmployeeteamID
  );

  React.useEffect(() => {
    if (doctorchip?.value) {
      setRowData((prevState) => {
        if (prevState.length === 0) return prevState;

        const updatedState = [...prevState];
        if (doctorchip.index !== undefined && doctorchip.index !== null) {
          updatedState[Number(doctorchip.index)] = {
            ...updatedState[Number(doctorchip.index)],
            doctor: TeamData?.employee_list ?? [],
            from_date: new Date(),
            is_primary: true,
          };

          return updatedState;
        } else {
          return prevState;
        }
      });
    }
  }, [doctorchip]);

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
  const [ListData, setListData] = React.useState<IMuiltiList[]>([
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
    if (employeeList?.data) {
      setColumnDefs((prev) => {
        const newColumnDefs = [...prev];
        if (newColumnDefs[3].cellEditorParams) {
          newColumnDefs[3].cellEditorParams.children = employeeList.data;
        }
        return newColumnDefs;
      });
    }
    if (employeegroupList?.data) {
      setColumnDefs((prev) => {
        const newColumnDefs = [...prev];
        if (newColumnDefs[2].cellEditorParams) {
          newColumnDefs[2].cellEditorParams.children = employeegroupList?.data;
        }
        return newColumnDefs;
      });
    }
    // if (TeamData) {
    //     setColumnDefs((prev) => {
    //         const newColumnDefs = [...prev];
    //         if (newColumnDefs[4].cellEditorParams) {
    //             newColumnDefs[4].cellEditorParams.children = TeamData?.employee_list;
    //         }
    //         return newColumnDefs;
    //     });
    // }
  }, [
    OtspecializationList?.data,
    employeeList?.data,
    employeegroupList?.data,
    TeamData,
  ]);
  console.log("employeelist", employeeList);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${columns?.sl_no?.column_display_name_1}`,
      field: "sl_no",
      width: 70,
      //   editable: Boolean(updateProperties?.isDisable),
      valueGetter: (params: any) => params.node.rowIndex + 1,
      checkboxSelection: true,
      pinned: "left",
      hide: !columns?.sl_no?.column_visibility,
    },
    {
      headerName: `${columns?.specialization_name?.column_display_name_1}`,
      field: "department_id",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      editable: true,
      cellEditorParams: {
        children: [],
      },
      cellRendererParams: {
        labelSelector: "specialization_name",
        valueSelector: "department_id",
        default_value: "department_id",
      },
      width: 200,
      //   onCellValueChanged: (evt) => {
      //     const departmentName = evt.data.department_id;
      //     setSelectedDepartmentName(departmentName);
      //     if (departmentName) {
      //       // gridRef.current!.api!.applyTransaction({
      //       //     add: [{ reference_id: uuidv4() }],
      //       // });
      //       setRowData((prev) => [...prev, defaultValue]);
      //     }
      //   },
      //   cellEditorSelector: () => {
      //     return {
      //       component: SelectAG,
      //       params: {
      //         labelSelector: "specialization_name",
      //         valueSelector: "department_id",
      //       },
      //     };
      //   },
      hide: !columns?.specialization_name?.column_visibility,
    },
    {
      headerName: `${columns?.team?.column_display_name_1}`,
      field: "team",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      editable: true,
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

        console.log("console===1", rowIndex, teamValue);

        // setDoctorChip({ value: teamValue, index: rowIndex });
        // setEmployyeID(teamValue);

        // if (teamValue !== null) {
        //     setColumnDefs((prev) => {
        //         const newDefs = [...prev];
        //         if (teamValue > 0) {
        //             newDefs[3].hide = true;
        //             newDefs[4].hide = false;
        //         } else {
        //             newDefs[3].hide = false;
        //             newDefs[4].hide = true;
        //         }
        //         return newDefs;
        //     });
        // }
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
      hide: !columns?.team?.column_visibility,
    },
    {
      headerName: `${columns?.doctor?.column_display_name_1}`,
      field: "doctor",
      cellEditor: AutoCompleteAG,
      cellRenderer: AutoCompleteCellRender,
      cellEditorSelector: () => {
        return {
          component: AutoCompleteAG,
          params: {
            labelSelector: "Name",
            valueSelector: "Id",
          },
        };
      },
      // onCellValueChanged: (evt) => {
      // if (evt.node?.lastChild === true) {
      //     gridRef.current!.api!.applyTransaction({
      //         add: [{ reference_id: uuidv4() }],
      //     });
      // }
      // },
      cellRendererParams: {
        labelSelector: "Name",
        valueSelector: "Id",
        default_value: "doctor",
      },
      cellEditorParams: {
        children: [],
      },
      editable: true,
      width: 200,
      hide: !columns?.doctor?.column_visibility,
    },
    {
      headerName: `Doctor`,
      field: "doctor",
      cellRenderer: (params: ICellRendererParams) => {
        return ConsultantNameRendererMemo(params ?? []);
      },

      cellEditorParams: {
        children: [],
      },
      // onCellValueChanged: (evt) => {
      // console.log("chip", evt?.node)
      // if (evt?.data.doctor) {
      //     // gridRef.current!.api!.applyTransaction({
      //     //     add: [{ reference_id: uuidv4() }],
      //     // });
      //     setRowData((prev) => [...prev, defaultValue])
      // }
      // },

      editable: false,
      width: 250,
      hide: true,
    },

    {
      headerName: `${columns?.from_date?.column_display_name_1}`,
      field: "from_date",
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellDataType: "from_date",
      cellRendererParams: {
        default_value: "from_date",
        pickerMode: "DATETIME",
        param_data: {
          // minDate: (checkLastDate),
          maxDate: null,
        },
      },

      cellEditorParams: {
        children: [],
      },
      width: 200,
      hide: !columns?.from_date?.column_visibility,
    },
    {
      headerName: `${columns?.to_date?.column_display_name_1}`,
      field: "to_date",
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      editable: true,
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
      hide: !columns?.to_date?.column_visibility,
    },
    {
      headerName: `${columns?.status?.column_display_name_1}`,
      field: "Status",
      cellEditor: SwitchAG,
      cellRenderer: SwitchRender,
      editable: true,
      width: 150,
      cellStyle: { paddingLeft: "2px" },
      cellRendererParams: {
        default_value: "Status",
      },
      hide: !columns?.status?.column_visibility,
    },
  ]);
  const gridStyle = React.useMemo(
    () => ({ height: "20vh", width: "100%" }),
    []
  );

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

  // React.useEffect(() => {
  //   if (updateProperties?.isCancel) {
  //     setListData([
  //       {
  //         reference_id: "",
  //         sl_no: 1,
  //         team: null,
  //         department_id: null,
  //         doctor: null,
  //         Status: true,
  //         from_date: null,
  //         to_date: null,
  //         patient_employee_encounter_id: null,
  //         is_primary: false,
  //       },
  //     ]);
  //     setRowData([
  //       {
  //         reference_id: "",
  //         sl_no: 1,
  //         team: null,
  //         department_id: null,
  //         doctor: null,
  //         Status: true,
  //         from_date: null,
  //         to_date: null,
  //         patient_employee_encounter_id: null,
  //       },
  //     ]);
  //   }
  // }, [updateProperties?.isCancel]);

  React.useEffect(() => {
    if (doctorlist && Array.isArray(doctorlist) && doctorlist.length > 0) {
      const formattedData =
        doctorlist &&
        doctorlist?.map((doctor, index) => ({
          sl_no: index + 1,
          specialization_id: doctor.specialization_id ?? null,
          team: null,
          doctor: doctor.doctor ?? null,
          from_date: doctor.treatment_from ?? null,
          to_date: doctor.treatment_to ?? null,
          Status: doctor.status ?? true,
          patient_employee_encounter_id:
            doctor.patient_employee_encounter_id ?? null,
          is_primary: doctor.is_primary,
          department_id: doctor.department_id,
        }));
      setRowData(formattedData as IMuiltiList[]);
      // setSelectedDepartmentName(Number(formattedData?.department_id))
    }
  }, [doctorlist]);

  React.useEffect(() => {
    // if (specilization || employe) {
    setRowData((prevState) => {
      if (prevState.length === 0) return prevState;

      const updatedState = [...prevState];
      const lastIndex = updatedState.length - 1;

      updatedState[lastIndex] = {
        ...updatedState[lastIndex],
        department_id: Number(depart) ?? null,
        specialization_id: Number(specilization) ?? null,
        doctor: employe ?? (null as any),
        from_date: new Date(),
        is_primary: true,
      };

      return updatedState;
    });
    setSelectedDepartmentName(Number(depart));
    if (specilization && employe) {
      setRowData((prev) => [...prev, defaultValue]);
    }
  }, [specilization, employe, gridRef, depart]);

  React.useEffect(() => {
    if (EmployeeteamID !== null) {
      setColumnDefs((prev) => {
        const newDefs = [...prev];
        if (EmployeeteamID > 0) {
          newDefs[3].hide = true;
          newDefs[4].hide = false;
        } else {
          newDefs[3].hide = false;
          newDefs[4].hide = true;
        }
        return newDefs;
      });
    }
  }, [EmployeeteamID]);

  const onCellValueChanged = (
    event: FirstDataRenderedEvent | CellValueChangedEvent
  ) => {
    let prevRowData: IMuiltiList[] = [];
    event.api.forEachNode((node: { data: IMuiltiList }, index: number) =>
      prevRowData.push(node.data)
    );
    const currentindex = (event as CellValueChangedEvent)?.rowIndex as number;
    const lastRowIndex = prevRowData.length - 2;
    const lastRow = prevRowData[lastRowIndex];

    if (prevRowData[currentindex]) {
      const currentRow = prevRowData[currentindex];
      // const validate = prevRowData.map((item: IMuiltiList, index: number) => {
      //     if (currentindex === index) {
      //         if (item?.from_date && item?.from_date !== null) {
      //             setCheckLastDate(item?.from_date);
      //         }

      //         if (
      //             currentRow?.from_date === null
      //             // currentRow?.from_date !== null
      //         ) {
      //             toast.error(`From Date can not be empty`);
      //         }
      //         if (currentRow?.from_date !== null && currentRow?.to_date !== null) {
      //             if (currentRow?.from_date >= currentRow?.to_date) {
      //                 toast.error(`From Date can not be greater then To Date`);
      //             }
      //         }
      //     }
      // });
    }
  };

  const handleOnUpdateClick = async () => {
    let valid = true;

    if (valid) {
      // let action = handleOnUpadte();
    } else {
      // setValidProperties((x) => ({
      //   ...x,
      //   isValid: false,
      //   isAction: "",
      // }));
    }
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };

  React.useImperativeHandle(ref, () => ({
    async getData() {
      ListData.splice(0, ListData.length);
      const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
      gridRef.current?.api.stopEditing();
      selectedNodes?.forEach((node) => {
        ListData.push({
          reference_id: uuidv4(),
          team: node.data.team ?? null,
          department_id: node.data.department_id ?? null,
          // doctor: node.data.doctor ?? null,
          // doctor: Array.isArray(Array().node.data.doctor) ? Array().node.data.doctor : null,
          Status: node.data.Status ?? true,
          from_date: node.data.from_date ?? null,
          to_date: node.data.to_date ?? null,
          patient_employee_encounter_id:
            node.data.patient_employee_encounter_id ?? 0,
          specialization_id: node.data.specialization_id ?? specilizationID,
          is_primary: node.data.is_primary ?? false,
          // is_primary: Number(depart) > 0 ? 1 : 0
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
  }));

  return (
    <LayoutSet2 title={"Select Multiple Doctor"}>
      <Grid sm={12} xs={12} md={12}>
        <Box sx={gridStyle}>
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            rowSelection={"multiple"}
            gridOptions={{
              theme: agGridThemeAT,
            }}
            singleClickEdit
            onCellValueChanged={onCellValueChanged}
            onFirstDataRendered={onCellValueChanged}
          />
        </Box>
      </Grid>
    </LayoutSet2>
  );
};
export default React.memo(Emr_patient_casualty_doctor_seg);
Emr_patient_casualty_doctor_seg.displayname = "Emr_patient_casualty_doctor_seg";
