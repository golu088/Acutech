import {
  Box,
  Button,
  List,
  Grid,
  Typography,
  Stack,
  ListItemButton,
} from "@mui/joy";

import * as React from "react";
import { AgGridReact } from "ag-grid-react";
//import useUser from "../../../Repository/Auth/useUser";
import { useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import {
  GetInvestigationListEP,
  GetSeletedInvestigationValueEP,
  investigationData,
  SaveUpdateInvestigationOrgWiseEP,
} from "@acutech_WEP_FORMS/EMR/emr_investigationWEB/emr_investigationWEB";
//import { enumHttpData, GlobalDateTimeFormat, isParseISODate } from "../../../myUtils/appConstants";
import {
  GetRowIdFunc,
  GetRowIdParams,
  ValueGetterParams,
} from "ag-grid-community";
// import format from "date-fns";
import format from "date-fns/format";
// import { format } from "date-fns/format";
import { toast } from "react-toastify";
import InvestigationEditBox from "./InvestigationEditBox";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { GetVisitDateAgainstPatientEP } from "@acutech_WEP_FORMS/FDS/fds_doctor_appointmentWEB/fds_doctor_appointmentWEB";
import { isParseISODate } from "@acutech_utils/appConstants";
import InputAG from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import { useQuery } from "@tanstack/react-query";
import { button1CSS } from "@acutech_appearance/customStyle";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";

export interface IBookingDetails {
  item_name: string;
  item_id: number;
  patient_investigation_id: number;
  booking_id: number;
  item_ids: string;
  result_date_1: string | Date;
  result_date?: string | Date;
  result_value: string;
  patient_investigation_result_id: number;
  prescribed_date: string | Date;
  Istatus: boolean;
  Last_updated_by: number;
  Last_update_date: string | Date;
}

export interface IVitalList {
  booking_id: number;
  appointment_date: string | Date;
  booking_number: string;
  patient_id: number;
  doctor_id: number;
  isFinal: boolean;
  prescription_number: string;
  flag: string;
  prescription_detail_id: number;
}

interface Props {
  selectedPatientId?: number;
  selectedBookingId?: number;
  selectedDoctorId?: number;
  selectedAppointmentDate?: Date;
  selectedPrescriptionDetailId?: number;
  selectedDepartmentId:number
}

export interface IVisitDate {
  booking_id: number;
  prescription_detail_id: number;
  prescription_number: string;
  appointment_date: string;
  booking_number: string;
  patient_id: number;
  doctor_id: number;
  isFinal: boolean;
}

const InvestigationListBox: React.FC<Props> = ({
  selectedPatientId,
  selectedBookingId,
  selectedDoctorId,
  selectedAppointmentDate,
  selectedPrescriptionDetailId,
  selectedDepartmentId
}) => {
  const formMethods = useForm({
    mode: "onBlur",
    // defaultValues: initValue,
  });

  const [addEdit, setAddEdit] = React.useState(true);
  const [
    selectedPatientInvetigationId,
    setSelectedPatientInvetigationId,
  ] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);

  const [
    currentPatientInvestigationId,
    setCurrentPatientInvestigationId,
  ] = React.useState(0);

  const [componentProperties, setcomponentProperties] = React.useState({
    selectedPatientId,
    selectedBookingId,
    selectedDoctorId,
    selectedAppointmentDate,
    selectedPrescriptionDetailId,
  });

  const gridRef = React.useRef<AgGridReact>(null);

  React.useEffect(() => {
    setcomponentProperties({
      selectedDoctorId,
      selectedBookingId,
      selectedPatientId,
      selectedAppointmentDate,
      selectedPrescriptionDetailId,
    });
    return () => { };
  }, []);

  const [columnDefs] = React.useState([
    {
      headerName: "SL #",
      field: "sl_no",
      maxWidth: 70,
      valueGetter: (params: ValueGetterParams) =>
        (params?.node?.rowIndex ?? 0) + 1,
    },
    {
      headerName: "Item name",
      maxWidth: 180,
      field: "item_name",
    },
    {
      headerName: "Prescribed date",
      maxWidth: 140,
      field: "prescribed_date",
    },
    {
      headerName: "Status",

      maxWidth: 80,
      valueGetter: (params: ValueGetterParams) => {
        return params?.data?.Istatus ? "Active" : "Inactive";
      },
    },
    {
      headerName: "Result date",
      field: "result_date",
      cellDataType: "date",
      maxWidth: 200,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      editable: true,
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      cellRendererParams: {
        pickerMode: "DATETIME",
        default_value: "result_date",
        children: [],
      },

      cellEditorParams: () => {
        return { children: [] };
      },
    },
    {
      headerName: "Result value",
      field: "result_value",
      minWidth: 250,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      editable: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,

      cellRendererParams: {
        default_value: "result_value",
        children: [],
        // rowNode.setData()
      },
    },
  ]);
  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams) => {
      return `${params.data.item_id}_${params.data.patient_investigation_id}`;
    };
  }, []);

  console.log("handleOnClickDate-", componentProperties);

  const {
    isLoading: isRowDataLoading,
    error: rowDataError,
    data: rowData,
    isFetching: isRowDataFetching,
    isError: isRowDataError,
    refetch: rowDataRefetch,
  } = useQuery<IBookingDetails[]>({
    queryKey: ["InveRowDataQKInv222", componentProperties],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetInvestigationListEP(
        Number(componentProperties.selectedPatientId),
        Number(componentProperties.selectedBookingId),
        5,
        Number(componentProperties.selectedPrescriptionDetailId)
      );

      if (res) {
        return res.data;
      } else {
        return [];
      }
    },
  });

  const {
    isLoading: isSelectedInvetigationLoading,
    error: selectedInvetigationError,
    data: selectedInvetigationList,
    isFetching: isSelectedInvetigationFetching,
    isError: isSelectedInvetigationError,
    refetch: selectedInvetigationRefetch,
  } = useQuery({
    queryKey: [
      "SeletedInveRowDataQK",
      componentProperties?.selectedPrescriptionDetailId,
      selectedBookingId,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let investigationDetail = await GetSeletedInvestigationValueEP(
        1,
        5,
        Number(componentProperties?.selectedBookingId),
        Number(componentProperties?.selectedPrescriptionDetailId)
      );

      return investigationDetail?.data[0].investigations;
    },
  });

  const validateFormNew = () => {
    //
    let valid = true;
    gridRef.current?.api.stopEditing();

    let api = gridRef.current?.api.getRenderedNodes();

    let vLen = api?.length ?? 0;
    let currentDate = new Date();
    console.log("currentDate", currentDate);
    // let json_data: investigationData[] = [];
    for (let n = 0; n < vLen; n++) {
      debugger;

      if (api) {
        if (
          api[n].data.result_value !== "" &&
          api[n].data.result_date === null
        ) {
          valid = false;
          toast.error("Fill result date ");
          return valid;
        }
        // if (api[n].data.result_date > currentDate) {
        //   valid = false;
        //   toast.error("Enter current date and time.");
        //   return valid;
        // }

        if (
          api[n].data.result_date !== null &&
          (!api[n].data.result_value || api[n].data.result_value === "")
        ) {
          valid = false;
          toast.error("Fill result value ");
          return valid;
        }
      }
    }
    console.log("resultdate", valid);
    return valid;
  };
  const handleOnSave = async () => {
    gridRef.current?.api.stopEditing();
    setTimeout(async () => {
      ///call validationFn
      if (validateFormNew() === false) {
        return;
      }

      let api = gridRef.current?.api.getRenderedNodes();

      let vLen = api?.length ?? 0;
      let json_data: investigationData[] = [];
      for (let n = 0; n < vLen; n++) {
        if (api && api[n].data) {
          if (api[n].data.result_date && api[n].data.result_date !== "") {
            api[n].data.result_date = format(
              isParseISODate(api[n].data.result_date) as Date,
              "yyyy-MM-dd HH:mm"
            );
          }
          json_data.push(api[n].data);
        }
      }
      setIsLoading(true);
      debugger;
      let result = await SaveUpdateInvestigationOrgWiseEP(
        0,
        0,
        componentProperties?.selectedPrescriptionDetailId,
        0,
        json_data
      );

      setIsLoading(false);
      if (result) {
        if (result.action === "success") {
          toast.success(result.error);
          rowDataRefetch();
          selectedInvetigationRefetch();
        } else {
          toast.error(result.error);
        }
      } else {
      }
    }, 150);
  };
  const handleClickOpen = async () => {
    const res = rowData?.find(
      (x: IBookingDetails) => x.booking_id === selectedBookingId
    );

    if (res && res?.patient_investigation_id) {
      setCurrentPatientInvestigationId(res?.patient_investigation_id ?? 0);
    }

    setAddEdit(false);
  };

  const handleOnBack = () => {
    setAddEdit(true);
  };

  const handleOnUpdate = (prescriptionDetailId:number) => {
    setAddEdit(true);
    rowDataRefetch();
    setcomponentProperties((prev)=>({...prev,prescriptionDetailId:prescriptionDetailId,selectedPrescriptionDetailId:prescriptionDetailId}))
    selectedInvetigationRefetch();

    console.log('handleOnUpdate-',prescriptionDetailId,componentProperties?.selectedPrescriptionDetailId);
    
  };

  const { data: visitDate } = useQuery({
    queryKey: ["InveListvisitDate"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetVisitDateAgainstPatientEP(
        1,
        5,
        Number(selectedDoctorId),
        Number(selectedPatientId),
        ""
      );
    },
  });

  const handleOnClickDate = async (
    evtVisitDateBookingId: number,
    evtAppointmentDate: Date,
    evtVisitPrescriptionDetailId: number
  ) => {
    /// setVisitDateBookingId(evtVisitDateBookingId);

    setcomponentProperties({
      selectedDoctorId: 0,
      selectedBookingId: evtVisitDateBookingId,
      selectedPatientId,
      selectedAppointmentDate: evtAppointmentDate,
      selectedPrescriptionDetailId: evtVisitPrescriptionDetailId,
    });
    rowDataRefetch();
    selectedInvetigationRefetch();
  };

  return (
    <React.Fragment>
      <Grid container spacing={1} mt={1}>
        <Grid xs={12} sm={10}>
          <Stack sx={{ display: "flex", height: "80%" }}>
            <Stack>
              {addEdit ? (
                <React.Fragment>
                  <Box>
                    <Grid
                      sm={12}
                      mt={0.5}
                      mb={0.5}
                      display="flex"
                      flexDirection="row"
                      justifyContent="flex-end"
                    >
                      {(rowData?.length ?? 0) > 0 && (
                        <Button
                          loading={isLoading}
                          size="sm"
                          sx={{
                            ...button1CSS,
                            marginRight: "10px",
                          }}
                          type="button"
                          onClick={handleOnSave}
                        >
                          Update
                        </Button>
                      )}

                      <Button
                        size="sm"
                        sx={{
                          ...button1CSS,
                        }}
                        startDecorator={
                          <AddIcon sx={{ fontSize: "15px" }}></AddIcon>
                        }
                        onClick={() => handleClickOpen()}
                      >
                        Add Investigation
                      </Button>
                    </Grid>
                  </Box>
                  <Box
                    className="ag-theme-balham"
                    sx={{ width: "100%", height: "calc(100vh - 305px )" }}
                  >
                    <AgGridReact
                      rowData={rowData ?? []}
                      getRowId={getRowId}
                      ref={gridRef}
                      columnDefs={columnDefs}
                      gridOptions={{
                        theme: agGridThemeAT,
                        rowSelection: "single",
                      }}
                      singleClickEdit
                      defaultColDef={{
                        cellStyle: () => ({
                          display: "flex",
                          alignItems: "center",
                        }),
                      }}
                    ></AgGridReact>
                  </Box>
                </React.Fragment>
              ) : (
                <InvestigationEditBox
                  rowData={rowData as []}
                  selectedBookingId={componentProperties.selectedBookingId}
                  selectedPatientId={selectedPatientId}
                  // selectedPatientInvetigationId={selectedPatientInvetigationId}
                  handleOnBack={handleOnBack}
                  handleOnUpdate={handleOnUpdate}
                  currentPatientInvestigationId={currentPatientInvestigationId}
                  selectedInvetigationId={selectedInvetigationList}
                  selectedPrescriptionDetailId={
                    componentProperties.selectedPrescriptionDetailId
                  }
                  selectedDepartmentId={selectedDepartmentId}
                ></InvestigationEditBox>
              )}
            </Stack>
          </Stack>
        </Grid>
        <Grid xs={12} sm={2}>
          <LayoutSet1 title="Date" sx={{ maxHeight: 400, overflow: "auto" }}>
            <List>
              {visitDate &&
                visitDate?.map((x: IVitalList) => (
                  <ListItemButton
                    component="a"
                    key={x.prescription_detail_id}
                    selected={
                      componentProperties.selectedAppointmentDate ===
                        x.appointment_date &&
                      componentProperties.selectedBookingId === x.booking_id
                    }
                    onClick={(evt) => {
                      handleOnClickDate(
                        x.booking_id,
                        x.appointment_date as Date,
                        x.prescription_detail_id
                      );
                      console.log("evt", x.booking_id, x.appointment_date);
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{ fontSize: { xs: "0.815rem", sm: "0.815rem" } }}
                      >
                        {x.appointment_date as string}{" "}
                      </Typography>
                      <Typography
                        level="title-md"
                        color="danger"
                        sx={{
                          fontSize: {
                            xs: "0.785rem",
                            sm: "0.785rem",
                            fontWeight: "bold",
                            minWidth: "123px",
                          },
                        }}
                        lineHeight={1}
                      >
                        {/* {x.booking_number} */}
                        {x.prescription_number}
                      </Typography>
                    </Box>
                  </ListItemButton>
                ))}
            </List>
          </LayoutSet1>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};
export default React.memo(InvestigationListBox);
