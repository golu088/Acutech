import {
  IDoctor,
  IDocumentRef,
  IEprescriptionComplaint,
  IEprescriptionInputData,
  IEprescriptionPatientDiagnosis,
  IEprescriptionPatientPrecaution,
  IEprescriptionSaveUpdate,
} from "@acutech_modules/EMR/Eprescription/IEprescription";
import { IUserInputMethod } from "@acutech_modules/EMR/Eprescription/IEPrescriptionInputBox";
import { AutocompleteOption, AutocompleteRenderGroupParams, Button, Grid, Option, styled, Typography } from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import AutoCompleteInputBox from "@acutech_lib/AutoCompleteInputBox";
import { useMetaData } from "@acutech_modules/EMR/dexie_hooks/useMetaData";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import SaveIcon from "@mui/icons-material/Save";
import Emr_epresc_document_file_sgm, {
  IDocumentList,
} from "@acutech_modules/EMR/Eprescription/emr_epresc_document_file_sgm";
import { GetPrescriptionDetail_EP, SaveUpdateEPrescriptionEP } from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import { IPrescriptionDetail } from "@acutech_modules/EMR/Eprescription/EprescriptionBox";
import { IDataResponseGeneric } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { toast } from "react-toastify";
import { IAppointmentBookingRes } from "./IAppointmentList";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetDoctorsByOrgLocEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctorsWEB/fds_doctorsWEB";
import { IGetUserOPDHelpDeskEP } from "@acutech_modules/HCS/hcs_user_help_desk/Ihcs_user_help_desk";

  const GroupItems = styled("ul")({
    padding: 0,
  });

interface IDefaultValue
  {
    followUpValue: string,
    previous_surgical_history: string,
    ddl_referral_department_id: number,
    ddl_referral_doctor_id: number,
    txt_referral_notes: string,
    atc_doctor: IDoctor|null
}

const defaultValues:IDefaultValue = {
  followUpValue: "",
  previous_surgical_history: "",
  ddl_referral_department_id: 0,
  ddl_referral_doctor_id: 0,
  txt_referral_notes: "",
  atc_doctor: null
};

interface IProps {
  selectedBooking:IAppointmentBookingRes | IGetUserOPDHelpDeskEP,
  handleClose: (isSuccess:boolean) => void;
}

const Msm_primary_complain_diagnosis_sgm = ({
  selectedBooking,
  handleClose,
}: IProps) => {
  const { booking_id,prescription_detail_id } = selectedBooking;

console.log('selectedBooking-',selectedBooking);


  const documetRef = React.useRef<IDocumentRef>(null);

  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValues,
  });

  const {
    getValues,
    reset,
    control,
    handleSubmit,
    watch,
    setValue,
  } = formMethods;
  const doctorWatch = watch("atc_doctor");
  const departmentIdWatch = watch("ddl_referral_department_id");
  const useMetaDataL = useMetaData();


  const [segmentProperties, setSegmentProperties] = React.useState({
    is_saving: false,
  });

  const [
    json_prescription_details,
    setJson_prescription_details,
  ] = React.useState<IPrescriptionDetail>({
    Additional_info_field1_data: [],
    Additional_info_field1_label: "",
    Additional_info_field1_mode: "",
    Additional_info_field2_data: [],
    Additional_info_field2_label: "",
    Additional_info_field2_mode: "",
    Additional_info_field3_data: [],
    Additional_info_field3_label: "",
    Additional_info_field3_mode: "",
    Additional_info_field4_data: [],
    Additional_info_field4_label: "",
    Additional_info_field4_mode: "TRIBUTE",
    Finalized_by: 0,
    Follow_Up_date: "",
    Follow_Up_unit: "Days",
    Follow_Up_value: "10",
    isFinal: 0,
    prescription_number: "",
    status: 1,
    isVisited: false,
    prescription_detail_id: 0,
    last_updated_date: "",
    prescription_date: "",
    prescription_file_name: ""
  });

  const [json_chief_complaint, setJson_chief_complaint] = React.useState<
    IEprescriptionComplaint
  >({
    mode: IUserInputMethod.TRIBUTE,
  });

  const [json_patient_precaution, setJson_patient_precaution] = React.useState<
    IEprescriptionPatientPrecaution
  >({});

  const [json_patient_diagnosis, setJson_patient_diagnosis] = React.useState<
    IEprescriptionPatientDiagnosis
  >({});

  const [json_document, setJsonDocument] = React.useState<IDocumentList[]>([]);

  const {
    isLoading: isMetaDataLoading,
    error: metaDataError,
    data: vMetaDataList,
    isFetching: isMetaDataFetching,
    isError: isMetaDataError,
  } = useQuery({
    queryKey: ["vMetaDataListPop"],
    queryFn: async () => {
      let res = await GetMetaDataEP("Disease", 5, 1);
      return res?.data as [];
    },
  });

  React.useEffect(() => {
    setMetaData();
  }, [vMetaDataList]);

  React.useEffect(()=>{
    getPrescriptionDetail();
  },[booking_id,prescription_detail_id])

  const setMetaData = async () => {
    const itemCount = await useMetaDataL?.countMetaData();

    if ((vMetaDataList?.length ?? 0) !== itemCount) {
      if ((vMetaDataList ?? []).length > 0) {
        if (itemCount > 0) {
          await useMetaDataL?.clearMetaData();
        }
        const res = await useMetaDataL?.addMetaData(
          vMetaDataList as IMetaData[]
        );
      }
    }
  };

  const { data: departmentList } = useQuery({
    queryKey: ["Eprescription", "GetDepartmentsEP"],
    queryFn: async () => {
      const jsonFilter = {
        flag: "REFERRAL_DOCTOR",
        bill_type: "CAT120,CAT130",
      };
      return await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const { data: doctorList } = useQuery({
    queryKey: ["employeeList", "Eprescription", departmentIdWatch],
    enabled: Number(departmentIdWatch ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        Number(departmentIdWatch ?? 0),
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const getMetaDataList: IMetaData[] = React.useMemo(() => {
    return useMetaDataL?.getMetaDataList;
  }, [useMetaDataL.countMetaData]);

  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: IEprescriptionInputData) => {
      if (data.For === "json_chief_complaint") {
        setJson_chief_complaint({
          ...json_chief_complaint,
          complaint_details: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_precaution") {
        setJson_patient_precaution({
          ...json_patient_precaution,
          Precaution: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_diagnosis") {
        setJson_patient_diagnosis({
          ...json_patient_diagnosis,
          doctor_notes: data.value,
          mode: data.mode,
        });
      }
    },
    [json_chief_complaint, json_patient_diagnosis, json_patient_precaution]
  );

  const onHandleSave =(isClose: boolean) => {
    saveEprescriptionData(isClose);
  }
    const getPrescriptionDetail = async () => {
      try {
        let prescriptionDetail = await GetPrescriptionDetail_EP(
          booking_id,
          0,
          0,
          true,
          Number(prescription_detail_id ?? 0),
          0,
          0
        );

        if (
          prescriptionDetail[0] &&
          prescriptionDetail[0].json_documents && 
          prescriptionDetail[0] &&
          prescriptionDetail[0].json_documents !== ""
        ) {
          let vJsonDocument = JSON.parse(
            prescriptionDetail[0].json_documents ?? ""
          );
  
          if(vJsonDocument){
            setJsonDocument(vJsonDocument as IDocumentList[]);
          }
  
        }
        if (prescriptionDetail && prescriptionDetail.length > 0) {
          let temp_json_comp = JSON.parse(prescriptionDetail[0].json_complaint);
          let temp_json_diag = JSON.parse(prescriptionDetail[0].json_diagnosis);

          let temp_json_prescription_details = JSON.parse(
            prescriptionDetail[0].json_prescription_details
          );
          let temp_json_patient_precaution = JSON.parse(
            prescriptionDetail[0].json_patient_precaution
          );

          if (
            temp_json_comp !== undefined &&
            temp_json_comp !== null &&
            temp_json_comp != ""
          ) {
            setJson_chief_complaint({
              ...json_chief_complaint,
              complaint_details:
                IUserInputMethod[temp_json_comp.entry_mode as "AUTOCOMPLETE"] ===
                IUserInputMethod.AUTOCOMPLETE
                  ? JSON.parse(temp_json_comp.complaint_detail)
                  : [{ metadata: temp_json_comp.complaint_detail }],
              mode: temp_json_comp.entry_mode,
              patient_complaint_id: temp_json_comp.patient_complaint_id,
              complaint_date: temp_json_comp.complaint_date,
              status: temp_json_comp.status,
            });
          }
          if (
            temp_json_diag !== undefined &&
            temp_json_diag !== null &&
            temp_json_diag != ""
          ) {
            setJson_patient_diagnosis({
              ...json_patient_diagnosis,
              mode: temp_json_diag.entry_mode,
              doctor_notes:
                IUserInputMethod[temp_json_diag.entry_mode as "AUTOCOMPLETE"] ===
                IUserInputMethod.AUTOCOMPLETE
                  ? JSON.parse(temp_json_diag.doctor_note)
                  : [{ metadata: temp_json_diag.doctor_note }],
              patient_diagnosis_id: temp_json_diag.patient_diagnosis_id,
              diagnosis_date: temp_json_diag.diagnosis_date,
              status: temp_json_diag.status,
            });
          }

          if (
            temp_json_patient_precaution !== undefined &&
            temp_json_patient_precaution !== null &&
            temp_json_patient_precaution != ""
          ) {
            setJson_patient_precaution({
              ...json_patient_precaution,
              // mode: temp_json_patient_precaution.entry_mode,
  
              Precaution:
                IUserInputMethod[
                  temp_json_patient_precaution.entry_mode as "AUTOCOMPLETE"
                ] === IUserInputMethod.AUTOCOMPLETE
                  ? JSON.parse(temp_json_patient_precaution.Precaution)
                  : [{ metadata: temp_json_patient_precaution.Precaution }],
              patient_prescribed_prescaution_id:
                temp_json_patient_precaution.patient_prescribed_prescaution_id,
              prescribed_date: temp_json_patient_precaution.prescribed_date,
              status: temp_json_patient_precaution.status,
            });
          }
            setValue("ddl_referral_department_id", temp_json_prescription_details?.referred_to_department_id ?? 0);
            setValue("ddl_referral_doctor_id", temp_json_prescription_details?.referred_to_doctor_id ?? 0);
            setValue("txt_referral_notes", temp_json_prescription_details?.referral_notes ?? null);


            setJson_prescription_details({
                ...json_prescription_details,
                Additional_info_field1_data:
                  temp_json_prescription_details.Additional_info_field1_data,
                Additional_info_field1_mode:
                  temp_json_prescription_details.Additional_info_field1_mode,
                Additional_info_field1_label:
                  temp_json_prescription_details.Additional_info_field1_label,
                Additional_info_field2_data:
                  temp_json_prescription_details.Additional_info_field2_data,
                Additional_info_field2_mode:
                  temp_json_prescription_details.Additional_info_field2_mode,
                Additional_info_field2_label:
                  temp_json_prescription_details.Additional_info_field2_label,
    
                Additional_info_field3_data:
                  temp_json_prescription_details.Additional_info_field3_data,
                Additional_info_field3_mode:
                  temp_json_prescription_details.Additional_info_field3_mode,
                Additional_info_field3_label:
                  temp_json_prescription_details.Additional_info_field3_label,
    
                Additional_info_field4_data:
                  temp_json_prescription_details.Additional_info_field4_data,
                Additional_info_field4_mode:
                  temp_json_prescription_details.Additional_info_field4_mode,
                Additional_info_field4_label:
                  temp_json_prescription_details.Additional_info_field4_label,
    
                Follow_Up_unit: temp_json_prescription_details.Follow_Up_unit,
                Follow_Up_date: temp_json_prescription_details.Follow_Up_date,
                Follow_Up_value:
                  temp_json_prescription_details.Follow_Up_value ?? "7",
                prescription_detail_id:
                  temp_json_prescription_details.prescription_detail_id,
                last_updated_date: temp_json_prescription_details.last_updated_date,

                Additional_info_field5_mode:
                  temp_json_prescription_details.Additional_info_field5_mode,
                Additional_info_field5_data:
                  temp_json_prescription_details.Additional_info_field5_data,
    
                Additional_info_field6_mode:
                  temp_json_prescription_details.Additional_info_field6_mode,
                Additional_info_field6_data:
                  temp_json_prescription_details.Additional_info_field6_data,
    
                prescription_date:
                  temp_json_prescription_details?.prescription_date,
    
                prescription_file_name:
                  temp_json_prescription_details?.prescription_file_name ?? "",
    
                Additional_info_field7_mode:
                  temp_json_prescription_details.Additional_info_field7_mode,
                Additional_info_field7_data:
                  temp_json_prescription_details.Additional_info_field7_mode ===
                  "AUTOCOMPLETE"
                    ? JSON.parse(
                        temp_json_prescription_details.Additional_info_field7_data
                      ).meta_data
                    : temp_json_prescription_details.Additional_info_field7_data,
                    treatment_by_employee_id: (temp_json_prescription_details?.treatment_by_employee_id ?? 0),
              });

        } 
      } catch (error) {
      } 
    };

  const saveEprescriptionData = async (
    isClose?: boolean
  ) => {

    try {

        setSegmentProperties((prev)=>({...prev,is_saving:true}))

        let temp_json_prescription_details: IPrescriptionDetail = json_prescription_details;


        if (
          temp_json_prescription_details.Additional_info_field1_data !==
            undefined &&
          temp_json_prescription_details.Additional_info_field1_data !== null
        ) {
          if (
            temp_json_prescription_details.Additional_info_field1_data[0] !==
              undefined &&
            temp_json_prescription_details.Additional_info_field1_data[0][
              "metadata"
            ] !== undefined
          ) {
          } else {
            let vOjc = [
              {
                metadata:
                  temp_json_prescription_details.Additional_info_field1_data ??
                  "",
              },
            ];

            temp_json_prescription_details.Additional_info_field1_data = (vOjc as unknown) as IMetaData[];
            setJson_prescription_details(temp_json_prescription_details);
          }
        }

        if (
          temp_json_prescription_details.Additional_info_field2_data !==
            undefined &&
          temp_json_prescription_details.Additional_info_field2_data !== null
        ) {
          if (
            temp_json_prescription_details.Additional_info_field2_data[0] !==
              undefined &&
            temp_json_prescription_details.Additional_info_field2_data[0][
              "metadata"
            ] !== undefined
          ) {
          } else {
            let vOjc = [
              {
                metadata:
                  temp_json_prescription_details.Additional_info_field2_data ??
                  "",
              },
            ];

            temp_json_prescription_details.Additional_info_field2_data = (vOjc as unknown) as IMetaData[];
            setJson_prescription_details(temp_json_prescription_details);
          }
        }

        if (
          temp_json_prescription_details.Additional_info_field3_data !==
            undefined &&
          temp_json_prescription_details.Additional_info_field3_data !== null
        ) {
          if (
            temp_json_prescription_details.Additional_info_field3_data[0] !==
              undefined &&
            temp_json_prescription_details.Additional_info_field3_data[0][
              "metadata"
            ] !== undefined
          ) {
          } else {
            let vOjc = [
              {
                metadata:
                  temp_json_prescription_details.Additional_info_field3_data ??
                  [],
              },
            ];

            temp_json_prescription_details.Additional_info_field3_data = (vOjc as unknown) as IMetaData[];
            setJson_prescription_details(temp_json_prescription_details);
          }
        }

        if (
          temp_json_prescription_details.Additional_info_field4_data !==
            undefined &&
          temp_json_prescription_details.Additional_info_field4_data !== null
        ) {
          if (
            temp_json_prescription_details.Additional_info_field4_data[0] !==
              undefined &&
            temp_json_prescription_details.Additional_info_field4_data[0][
              "metadata"
            ] !== undefined
          ) {
          } else {
            let vOjc = [
              {
                metadata:
                  temp_json_prescription_details.Additional_info_field4_data ??
                  "",
              },
            ];

            temp_json_prescription_details.Additional_info_field4_data = (vOjc as unknown) as IMetaData[];
            setJson_prescription_details(temp_json_prescription_details);
          }
        }

        const vValue = getValues();

        let uploadDocumentIds = await documetRef.current?.getData();

        let result: IDataResponseGeneric<IEprescriptionSaveUpdate> = (await SaveUpdateEPrescriptionEP<
          IEprescriptionSaveUpdate
        >(
          Number(booking_id),
          JSON.stringify([]),
          JSON.stringify([json_chief_complaint]),
          JSON.stringify([json_patient_diagnosis]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([
            {
              ...temp_json_prescription_details,
              isVisited:
                temp_json_prescription_details.isVisited == false
                  ? 0
                  : temp_json_prescription_details.isVisited,

            Additional_info_field6_mode: "TRIBUTE",
            referral_department_id:vValue?.ddl_referral_department_id ?? null,
            referral_doctor_id:vValue?.ddl_referral_doctor_id ?? null,
            referral_notes:vValue?.txt_referral_notes ?? null,
                upload_document_ids:uploadDocumentIds ?? null,
                referred_by_department_id:selectedBooking?.doctor_details?.department_id,
                doctor_id: getValues("atc_doctor"),
            },
          ]),
          JSON.stringify([json_patient_precaution]),
          JSON.stringify([]),
          JSON.stringify([]),
         JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          JSON.stringify([]),
          prescription_detail_id ?? 0,
          0,
          0,
          JSON.stringify([])
        )) as IDataResponseGeneric<IEprescriptionSaveUpdate>;

        if (result?.body?.action === "success") {
          
            if (isClose) {
                handleClose && handleClose(true);
              }

        }
        toast[result?.body?.action as "success"](result?.body?.error);
      } catch (error) {
        toast.error("Something went wrong.");
      } finally {
        setSegmentProperties((prev)=>({...prev,is_saving:false}))

      }
  };

    const {
      isLoading: isDoctorsListLoading,
      error: doctorsListError,
      data: doctorLists,
      isFetching: isDoctorsListFetching,
      isError: isDoctorsListError,
      refetch: doctorListRefetch,
    } = useQuery({
      queryKey: ["PriaryComplain",selectedBooking?.doctor_details?.department_id],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const jsonFilter = JSON.stringify({
          flag: "OPD_DOC",
          department_id:selectedBooking?.doctor_details?.department_id ?? 0
        });
        let res = await GetDoctorsByOrgLocEP(0, true, 5, 1, jsonFilter);  
        if (res?.data) {
          return res.data;
        } else {
          return [];
        }
      },
    });


      React.useEffect(() => {
        if (doctorLists && doctorLists?.length ) {
          const savedTreamentEmpId = json_prescription_details?.treatment_by_employee_id ;          

          const found = doctorLists.find(
            (doc: IDoctor) => doc.employee_id === savedTreamentEmpId
          );
          setValue("atc_doctor", found);
        }
      }, [doctorLists,json_prescription_details?.treatment_by_employee_id]);


      console.log('savedTreamentEmpId-',json_prescription_details);



  return (
    <Grid container spacing={1}>
      <Grid xs={12} sx={{ marginTop: "10px" }}>
        <FormProvider {...formMethods}>
          {/* <LayoutSet1 title={"Referred To Details"}> */}
          <Grid container spacing={1}>
            <Grid xs={12} sm={5} md={3.6} lg={2.5}>
              <SelectRF
                name="ddl_referral_department_id"
                label={"Referred To Department"}
              >
                <Option value={0}>{"--Select--"}</Option>
                {departmentList?.data &&
                  departmentList?.data?.map((dep: IDepartment) => (
                    <Option key={dep.department_id} value={dep.department_id}>
                      {dep.department_name}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>

            <Grid xs={12} sm={5} md={4} lg={2.5}>
              <SelectRF
                name="ddl_referral_doctor_id"
                label={"Referred To Doctor"}
              >
                <Option value={0}>{"--Select--"}</Option>
                {doctorList?.data &&
                  doctorList?.data?.map((data: IEmployees1) => (
                    <Option key={data?.employee_id} value={data?.employee_id}>
                      {data?.employee_name}{" "}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>

            <Grid xs={12} sm={12} md={4} lg={3}>
              <InputRF
                name="txt_referral_notes"
                label={"Referred To Notes"}
                autoComplete="off"
              ></InputRF>
            </Grid>

            <Grid xs={12} sm={12} md={4} lg={4}>
              <AutoCompleteRF<IDoctor>
                name="atc_doctor"
                sx={{
                  paddingLeft:
                    doctorWatch?.department_name &&
                    doctorWatch?.department_name !== ""
                      ? "3px"
                      : undefined,
                }}
                label={"Treatment By"}
                placeholder={"-- Select -- "}
                startDecorator={
                  doctorWatch?.department_name && (
                    <Typography
                      title="Department"
                      variant="soft"
                      color="primary"
                      level="body-sm"
                      sx={{
                        border: "none",
                        borderTopLeftRadius: "5px",
                        borderBottomLeftRadius: "5px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                        paddingLeft: "6px",
                        paddingRight: "6px",
                      }}
                    >
                      {doctorWatch?.department_name}
                    </Typography>
                  )
                }
                optionList={
                  doctorLists?.sort(
                    (a: IDoctor, b: IDoctor) =>
                      -b?.department_name?.localeCompare(a?.department_name)
                  ) ?? []
                }
                getOptionLabel={(option: IDoctor) => `${option.full_name}`}
                isOptionEqualToValue={(option: IDoctor, value: IDoctor) =>
                  option.full_name === value.full_name &&
                  option?.department_id === value?.department_id
                }
                groupBy={(option: IDoctor) => option.department_code}
                slotProps={{
                  listbox: {
                    sx: {
                      padding: 0,
                    },
                  },
                }}
                renderGroup={(params: AutocompleteRenderGroupParams) => (
                  <li key={params.key}>
                    <Typography
                      level="title-sm"
                      variant="soft"
                      sx={{
                        position: "sticky",
                        top: "-1px",
                        padding: "4px 10px",
                        color: "var(--Main-Header-Background)",
                        fontWeight: "bold",
                        fontSize: "13px",
                        textTransform: "capitalize",
                        zIndex: 1,
                      }}
                    >
                      {params?.group?.toLowerCase()}
                    </Typography>

                    <GroupItems>{params?.children}</GroupItems>
                  </li>
                )}
                renderOption={(propss: any, option: IDoctor) => (
                  <AutocompleteOption {...propss} key={option.doctor_id}>
                    {option.full_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              ></AutoCompleteRF>
            </Grid>

          </Grid>
          {/* </LayoutSet1> */}
        </FormProvider>
      </Grid>

      <Grid xs={12}>
        <AutoCompleteInputBox
          key="json_chief_complaint"
          For="json_chief_complaint"
          toggleDisabled={
            Number(json_chief_complaint?.patient_complaint_id ?? 0) > 0
          }
          selectedValue={json_chief_complaint.complaint_details as []}
          selectedMode={IUserInputMethod.TRIBUTE}
          onBlur={onEPrescriptionInputBoxChange}
          label={"Symptoms"}
          list={getMetaDataList as []}
        ></AutoCompleteInputBox>
      </Grid>

      <Grid xs={12}>
        <AutoCompleteInputBox
          key="json_patient_precaution"
          For="json_patient_precaution"
          onBlur={onEPrescriptionInputBoxChange}
          label={"Treatment"}
          list={[]}
          selectedValue={json_patient_precaution?.Precaution as []}
          selectedMode={IUserInputMethod.TRIBUTE}
          toggleDisabled={true}
          toggleHide={true}
        ></AutoCompleteInputBox>
      </Grid>

      <Grid xs={12}>
        <AutoCompleteInputBox
          key="json_patient_diagnosis"
          For="json_patient_diagnosis"
          onBlur={onEPrescriptionInputBoxChange}
          label={"Diagnosis"}
          selectedValue={json_patient_diagnosis.doctor_notes as []}
          selectedMode={IUserInputMethod.TRIBUTE}
          toggleDisabled={
            Number(json_patient_diagnosis?.patient_diagnosis_id ?? 0) > 0
          }
          list={getMetaDataList as []}
        ></AutoCompleteInputBox>
      </Grid>

      <Grid xs={12}>
        <Emr_epresc_document_file_sgm
          ref={documetRef}
          booking_id={booking_id}
          defaultData={json_document ?? []}
          display_name="Document And File"
          expanded={false}
        ></Emr_epresc_document_file_sgm>
      </Grid>

      <Grid container spacing={1} marginTop={1.5} xs={12}>
        <Grid xs={12} sm={6} sx={{ width: "-webkit-fill-available" }}>
          <Button
            fullWidth
            color="primary"
            variant="soft"
            onClick={() => {
              handleClose && handleClose(false);
            }}
            size="sm"
            sx={{
              backgroundColor: "#e6e6e6",
              minHeight: "0.4rem",
              "&.Mui-focused, &:hover": {
                backgroundColor: "Highlight",
                color: "white",
                cursor: "pointer",
              },
            }}
          >
            Close
          </Button>
        </Grid>

        <Grid xs={12} sm={6} sx={{ width: "-webkit-fill-available" }}>
          <Button
            loading={segmentProperties?.is_saving}
            fullWidth
            color="primary"
            variant="soft"
            onClick={() => {
              onHandleSave(true);
            }}
            size="sm"
            sx={{
              backgroundColor: "#e6e6e6",
              minHeight: "0.4rem",
              "&.Mui-focused, &:hover": {
                backgroundColor: "Highlight",
                color: "white",
                cursor: "pointer",
              },
            }}
            startDecorator={
              <SaveIcon
                sx={{
                  fontSize: "16px",
                }}
              ></SaveIcon>
            }
          >
            Save & Close
          </Button>
        </Grid>
      </Grid>
    </Grid>
  );
};
export default React.memo(Msm_primary_complain_diagnosis_sgm);
Msm_primary_complain_diagnosis_sgm.displayName =
  "Msm_primary_complain_diagnosis_sgm";