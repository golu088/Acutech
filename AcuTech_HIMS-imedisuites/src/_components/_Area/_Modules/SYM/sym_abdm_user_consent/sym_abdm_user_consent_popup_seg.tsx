import {
  containerSpacing2CSS,
  CSSDialogTitle,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { useMediaQuery, useTheme } from "@mui/material";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { InsertConsentRequestOnInitEP } from "@acutech_WEP/Abdmcon/HIU/hiuWEB/hiuWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import utc from "dayjs/plugin/utc";
import { v4 as uuidv4 } from "uuid";
import {
  Button,
  Checkbox,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import {
  QueryObserverResult,
  RefetchOptions,
  useQuery,
} from "@tanstack/react-query";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import PatientSearchRF from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IDefaultFormValue } from "./ISym_abdm_user_consent_seg";
import { GetAbdmRequesterEP } from "@acutech_WEP/Task/SYM/sym_orgWEB/sym_orgWEB";
import { format } from "date-fns";
import { GetPatientNameWithABHAEP } from "@acutech_WEP/Task/HIU/hiuWEB/hiuWEB";
import dayjs from "dayjs";
import { SearchAgainstABHAEP } from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/abha_profilesWEB";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
interface IDefaultValue {
  txt_purpose_of_req: string;
  txt_patient_name: string;
  txt_patient_abha: string;
  ddl_health_info_type: string[];
  dt_erase_date: string | Date;
  dt_date_from: string | Date;
  dt_date_to: string | Date;
  txt_registration_no: string;
}
interface IProps {
  openConsentForm: boolean;
  OnCloseFormPopup: (onClose: boolean) => void;

  consentRefech: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>;
}
const Sym_abdm_user_consent_popup_seg = (props: IProps) => {
  dayjs.extend(utc);
  const defaultValue: IDefaultValue = {
    txt_purpose_of_req: "",
    txt_patient_name: "",
    txt_patient_abha: "",
    txt_registration_no: "",
    dt_date_from: new Date(
      new Date(new Date().setMonth(new Date().getMonth() - 3)).setHours(
        0,
        0,
        0,
        0,
      ),
    ),
    dt_date_to: new Date(),
    dt_erase_date: new Date(
      new Date(new Date().setMonth(new Date().getMonth() + 1)).setHours(
        0,
        0,
        0,
        0,
      ),
    ),
    ddl_health_info_type: [],
  };
  const formMethods = useForm<IDefaultValue>({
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
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const { data: abdmReqList } = useQuery({
    queryKey: ["ABDM_PURPOSE_OF_REQUEST"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("ABDM_PURPOSE_OF_REQUEST", true, 5, 1);
      return res?.data;
    },
  });

  const { data: abdmHealthList } = useQuery({
    queryKey: ["ABDM_HEALTH_INFO_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("ABDM_HEALTH_INFO_TYPE", true, 5, 1);
      return res?.data;
    },
  });
  const { data: abdmReqester } = useQuery({
    queryKey: ["GetAbdmRequester"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetAbdmRequesterEP("", 0, 5, "", 0, 0, 0, "");
      return res?.data;
    },
  });

  const [patientNameRefresh, setPatientNameRefresh] = React.useState(false);

  const {
    data: patientName,
    refetch: patientRefech,
    isRefetching: ispatientRefeching,
    isFetching: ispatientFeching,
    isLoading: isLoadingPatient,
  } = useQuery({
    queryKey: ["GetPatientNameWithABHA", patientNameRefresh],
    // enabled: vValues?.txt_patient_abha !== "",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const vValues = getValues();
      const res = await GetPatientNameWithABHAEP(
        "",
        vValues?.txt_patient_abha,
        0,
        0,
        "",
        0,
        0,
        0,
        "",
      );
      return res?.data;
    },
  });
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [checkLoading, setCheckLoading] = React.useState(false);
  const ClickInSearch = async () => {
    setCheckLoading(true);
    setValue("txt_patient_name", "");
    setValue("txt_registration_no", "");
    const vValues = getValues("txt_patient_abha");

    const request = {
      abhaAddress: vValues,
    };
    try {
      const res = await SearchAgainstABHAEP(request);

      if (res?.action === "success") {
        const data = JSON.parse(res?.data);
        setValue("txt_patient_name", data?.fullName ?? "");
        toast.success(res?.title);
        setCheckLoading(false);
      } else if (res?.action == "error") {
        setValue("txt_patient_name", "");
        setValue("txt_registration_no", "");

        toast.error(res?.title);
        setCheckLoading(false);
        setFocus("txt_patient_abha");
      } else {
        setValue("txt_patient_name", "");
        setValue("txt_registration_no", "");

        toast.error("InCorrect ABHA Address");
        setCheckLoading(false);
        setFocus("txt_patient_abha");
      }
    } catch (error) {
      toast.error("InCorrect ABHA Address");
      setFocus("txt_patient_abha");
      setCheckLoading(false);
    } finally {
      setCheckLoading(false);
    }
  };

  console.log("");

  const getRegNumber = React.useMemo(() => {
    if (patientName && patientName.length > 0) {
      return patientName[0]?.registration_number ?? "";
    }
  }, [patientName, ispatientRefeching, patientNameRefresh]);

  React.useEffect(() => {
    const abha = getValues("txt_patient_abha");

    if (getRegNumber && abha) {
      setValue("txt_registration_no", getRegNumber);
    }
  }, [getRegNumber, patientNameRefresh]);

  console.log("abdmReqList--", abdmHealthList);
  const [isSubmit, setIsSubmit] = React.useState(false);
  const hadleOnSubmit = async () => {
    setIsSubmit(true);
    debugger;
    const param = getValues();

    if (param?.txt_patient_abha === "") {
      setFocus("txt_patient_abha");
      toast.error("Please enter Patient ABHA");

      setIsSubmit(false);
      return;
    } else if (param?.txt_patient_name === "") {
      toast.error("No Patient Found!");
      setFocus("txt_patient_abha");
      setIsSubmit(false);
      return;
    } else if (param?.txt_purpose_of_req === "") {
      setFocus("txt_purpose_of_req");
      toast.error("Please select Purpose Of Request");
      setIsSubmit(false);
      return;
    } else if (param?.dt_date_from === "") {
      setFocus("dt_date_from");
      toast.error("Please select Date From");
      setIsSubmit(false);
      return;
    } else if (param?.dt_date_to === "") {
      setFocus("dt_date_to");
      toast.error("Please select Date To");
      setIsSubmit(false);
      return;
    } else if (param?.dt_erase_date === "") {
      setFocus("dt_erase_date");
      toast.error("Please select Erase Date");
      setIsSubmit(false);
      return;
    } else if (param?.ddl_health_info_type.length === 0) {
      setFocus("ddl_health_info_type");
      toast.error("Please select Health Information Type");
      setIsSubmit(false);
      return;
    }

    const params = {
      patient_name: param?.txt_patient_name,
      dob: patientName ? patientName[0]?.date_of_birth : "",
      uhid: patientName ? patientName[0]?.registration_number : "",
      gender: patientName ? patientName[0]?.gender : "",
      requestId: uuidv4(),
      timestamp: new Date(),
      consent: {
        purpose: {
          text: param?.txt_purpose_of_req,
          code:
            abdmReqList?.find(
              (x: {
                quick_code_value_id: number;
                code: string;
                description: string;
              }) => x?.description === param?.txt_purpose_of_req,
            )?.code ?? "",
          refUri: "https://www.abdm.gov.in",
        },
        patient: {
          id: param?.txt_patient_abha,
        },
        hiu: {
          id: abdmReqester[0]?.facility_id ?? "",
        },
        hip: null,
        careContexts: null,
        requester: {
          name: abdmReqester[0]?.add_line_1,
          identifier: {
            type: "HIU_ID",
            value: abdmReqester[0]?.facility_id ?? "",
            system: "https://abdm.gov.in/hiu",
          },
        },
        hiTypes: param?.ddl_health_info_type,

        // [
        //   "Prescription",
        //   "DiagnosticReport",
        //   "DischargeSummary",
        //   "ImmunizationRecord",
        //   "HealthDocumentRecord",
        //   "WellnessRecord",
        //   "OPConsultation",
        // ],
        permission: {
          accessMode: "VIEW",
          dateRange: {
            //from: format(param?.dt_date_from as Date, "yyyy-MM-dd HH:mm:ss"),
            // to: format(param?.dt_date_to as Date, "yyyy-MM-dd HH:mm:ss"),
            from: dayjs(param?.dt_date_from)
              .utc()
              .format("YYYY-MM-DD[T]HH:mm:00.000[Z]"),
            to: dayjs(param?.dt_date_to)
              .utc()
              .format("YYYY-MM-DD[T]HH:mm:00.000[Z]"),
          },
          dataEraseAt: dayjs(param?.dt_erase_date)
            .utc()
            .format("YYYY-MM-DD[T]HH:mm:00.000[Z]"),
          frequency: {
            unit: "HOUR",
            value: 1,
            repeats: 0,
          },
        },
      },
    };

    const request = {
      consent_json: JSON.stringify(params),
      flag: "",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
    };
    try {
      let res = await InsertConsentRequestOnInitEP(request);
      if (res.success === true) {
        toast.success(res?.message);

        onHandleClose();
        props?.consentRefech();

        setIsSubmit(false);
      }
    } catch (error) {
      toast.error("something went wrong");
      setIsSubmit(false);
    } finally {
      // setSectionProperties((prev) => ({
      //   ...prev,
      //   isSavingLoading: false,
      // }));
      setIsSubmit(false);
    }
  };

  const onHandleClose = () => {
    props?.OnCloseFormPopup(false);
    reset({ ...defaultValue });
  };

  return (
    <Modal
      open={props?.openConsentForm}
      //   onClose={props?.OnCloseFormPopup(false)}
    >
      <ModalDialog size="sm" layout={fullScreen ? "fullscreen" : "center"}>
        <LayoutSet1
          title={"Consent Request Form"}
          toolbar={
            <ModalClose
              sx={{
                alignItems: "start",
              }}
              onClick={() => {
                onHandleClose();
              }}
            />
          }
        >
          <DialogContent
            sx={{
              width: { xs: "93vw", md: "60w", lg: "60vw" },
              paddingRight: { xs: "6px", md: "10px" },
              paddingLeft: { xs: "4px", md: "15px" },
              // maxHeight: { xs: 700, sm: 1000, md: 450 },
              // overflow: 'visible',
              overflow: "auto",
            }}
          >
            <FormProvider {...formMethods}>
              <Grid
                container
                sx={{
                  ...containerSpacing2CSS,
                }}
              >
                <Grid xs={8} sm={4}>
                  <InputRF
                    name="txt_patient_abha"
                    label="Patient ABHA"
                    isRequired={true}
                    onBlur={(e) => {
                      const vData = getValues();
                      if (vData?.txt_patient_abha === "") {
                        setValue("txt_patient_name", "");
                        setValue("txt_registration_no", "");
                      }
                      // if (
                      //   vData?.txt_patient_abha !== "" &&
                      //   patientName === null &&
                      //   ispatientFeching === false &&
                      //   isLoadingPatient === false
                      // ) {
                      //   toast.error("No Patient Found!");
                      // }
                    }}
                  ></InputRF>
                  {/* <PatientSearchRF
                  apiFn={() => {
                    return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=ABHA`;
                  }}
                  name="txt_patient_abha"
                  label="Patient ABHA"
                  Flag="ABHA"
                  // startdisabled={tooglebtn === "NEW_ADMISSION" ? true : false}
                /> */}
                </Grid>
                <Grid xs={4} sm={2}>
                  <Stack
                    marginTop={"12px"}
                    spacing={2}
                    direction="row"
                    height={"24px"}
                  >
                    <Button
                      sx={{ padding: "5px 10px" }}
                      variant="soft"
                      onClick={() => {
                        ClickInSearch();
                        setPatientNameRefresh((prev) => !prev);
                      }}
                      loading={checkLoading}
                    >
                      Search
                    </Button>
                  </Stack>
                </Grid>
                <Grid xs={12} sm={3}>
                  <InputRF
                    name="txt_patient_name"
                    label="Patient Name"
                    disabled={true}
                  ></InputRF>
                </Grid>
                <Grid xs={12} sm={3}>
                  <InputRF
                    name="txt_registration_no"
                    label="UHID No."
                    disabled={true}
                  ></InputRF>
                </Grid>
                <Grid xs={12} sm={6}>
                  <SelectRF
                    name="txt_purpose_of_req"
                    label="Purpose Of Request"
                    isRequired={true}
                  >
                    {abdmReqList?.map(
                      (x: {
                        quick_code_value_id: number;
                        code: string;
                        description: string;
                      }) => (
                        <Option
                          key={x?.quick_code_value_id}
                          value={x?.description}
                        >
                          {x?.description}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
                <Grid xs={12} sm={6}>
                  <DateTimePickerRF
                    // maxTime={new Date()}
                    maxDate={new Date()}
                    // minTime={new Date()}
                    minDate={
                      new Date(
                        new Date().setFullYear(new Date().getFullYear() - 1),
                      )
                    }
                    name="dt_date_from"
                    variant="outlined"
                    label={"Date From"}
                    title={"Date From"}
                    isRequired={true}
                    format={"dd/MM/yyyy HH:mm"}
                    ampm={false}
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  />
                </Grid>
                <Grid xs={12} sm={6}>
                  <DateTimePickerRF
                    name="dt_date_to"
                    variant="outlined"
                    label={"Date To"}
                    title={"Date To"}
                    isRequired={true}
                    format={"dd/MM/yyyy HH:mm"}
                    ampm={false}
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  />
                </Grid>
                <Grid xs={12} sm={6}>
                  <DateTimePickerRF
                    name="dt_erase_date"
                    variant="outlined"
                    label={"Erase Date"}
                    title={"Erase Date"}
                    isRequired={true}
                    // minTime={new Date()}
                    minDate={new Date()}
                    format={"dd/MM/yyyy HH:mm"}
                    ampm={false}
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  />
                </Grid>
                <Grid xs={12} sm={12}>
                  <SelectRF
                    name="ddl_health_info_type"
                    label={"Health Information Type"}
                    multiple
                    isRequired={true}
                    isCheckbox={true}
                  >
                    {abdmHealthList?.map(
                      (x: {
                        quick_code_value_id: number;
                        code: string;
                        description: string;
                      }) => (
                        <Option key={x?.quick_code_value_id} value={x?.code}>
                          <Checkbox overlay label={x?.description}></Checkbox>
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              </Grid>
            </FormProvider>
          </DialogContent>

          <DialogActions sx={{ justifyContent: "center" }}>
            <Button
              variant="solid"
              color="primary"
              loading={isSubmit}
              onClick={() => hadleOnSubmit()}
              sx={{ minWidth: "100px" }}
            >
              Submit
            </Button>

            <Button
              variant="outlined"
              color="danger"
              onClick={() => {
                onHandleClose();
              }}
              sx={{ minWidth: "100px" }}
            >
              Close
            </Button>
          </DialogActions>
        </LayoutSet1>
      </ModalDialog>
    </Modal>
  );
};
export default React.memo(Sym_abdm_user_consent_popup_seg);
Sym_abdm_user_consent_popup_seg.displayName = "Sym_abdm_user_consent_popup_seg";
