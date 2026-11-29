"use client";
import * as React from "react";
import {
  containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import { Button, Grid, IconButton, Stack } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { IMrdFilterDefaultValue, IMrdOnSearch } from "./iemr_patient_mrd";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { format } from "date-fns";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { SxProps } from "@mui/joy/styles/types";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PatientSearchRF from "@acutech_lib/PatientSearchRF";

import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const defaultValue: IMrdFilterDefaultValue = {
  tgl_btn_bill_type: "OPD",
  atc_search_result: {
    search_flag: "registration",
    patient_details: null,
  },
  dt_from_date: null,
  dt_to_date: null,
};
interface IProps {
  onHandleFilterBn: (data: IMrdOnSearch) => void;
  admissionNumber?: string;
  isLoading: boolean;
  flag?: string;
  clearAll?: () => void;
  param_patient_encounter_id?: number;
  param_patient_id?: number;
  patientDetails?: IPatientTemplateRes1 & IPatientRegDetailsTem1;
}

const Emr_patient_mrd_filter_sgm = (
  {
    ref,
    onHandleFilterBn,
    admissionNumber,
    isLoading,
    flag,
    clearAll,
    param_patient_id,
    param_patient_encounter_id,
    patientDetails
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const formMethods = useForm<IMrdFilterDefaultValue>({
    mode: "onBlur",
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

  const billTypeWatch = watch("tgl_btn_bill_type");
  const fromDateWatch = watch("dt_from_date");
  const toDateWatch = watch("dt_to_date");
  const watchPatient = watch("atc_search_result");

  const updateQueryString = (isClear = false) => {
    if (isClear) {
      if (searchParams.toString()) {
        router.replace(pathname, { scroll: false });
      }
      return;
    }


    if (isSearchFromQuery.current) {
      isSearchFromQuery.current = false;
      return;
    }

    if (!patientDetails) return;

    const params = new URLSearchParams(searchParams.toString());

    const billType = getValues("tgl_btn_bill_type");

    params.set("flag", billType ?? "");

    if (billType === "OPD") {
      if (patientDetails.patient_id) {
        params.set("patient_id", String(patientDetails.patient_id));
      }

      params.delete("patient_encounter_id");
      params.delete("patient_admission_no");
    } else {
      if (patientDetails.patient_encounter_id) {
        params.set(
          "patient_encounter_id",
          String(patientDetails.patient_encounter_id)
        );
      }

      params.delete("patient_id");
    }

    if (params.toString() === searchParams.toString()) return;

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  };

  React.useEffect(() => {
    if (patientDetails) {
      updateQueryString();
    }
  }, [patientDetails]);

  const lastSearchRef = React.useRef("");

  const onHandleFilterClick = async (refreshKey?: string) => {

    await handleSubmit(
      (param: IMrdFilterDefaultValue) => {

        const pDetails = param?.atc_search_result?.patient_details;


        const registrationNo = pDetails?.ssn ?? pDetails?.registation_no ?? "";

        const admissionNo = pDetails?.admission_number ?? "";

        if (
          billTypeWatch === "OPD" && !registrationNo.trim()
        ) {
          toast.error("Please Select Patient");
          return;
        }

        if (
          billTypeWatch === "IPD" &&
          !admissionNo.trim()
        ) {
          toast.error("Please Select Patient");
          return;
        }

        const payload = {
          ...param,
          txt_registration_number: registrationNo,
          txt_admission_number: admissionNo,
          uid: refreshKey,
          dt_from_date:
            param?.dt_from_date === null
              ? ""
              : format(param?.dt_from_date as Date, "yyyy-MM-dd"),
          dt_to_date:
            param?.dt_to_date === null
              ? ""
              : format(param?.dt_to_date as Date, "yyyy-MM-dd"),

        };

        const currentSearch = JSON.stringify(payload);
        if (lastSearchRef.current === currentSearch) {
          return;
        }

        lastSearchRef.current = currentSearch;


        onHandleFilterBn &&
          onHandleFilterBn(payload);
      },
      (param: FieldErrors<IMrdFilterDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IMrdFilterDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IMrdFilterDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };


  console.log('patientDetails--', patientDetails);

  const hasAutoSearched = React.useRef(false);
  const isSearchFromQuery = React.useRef(false);

  const getPatientDetails = React.useMemo(() => {
    return watchPatient?.patient_details;
  }, [watchPatient]);

  React.useEffect(() => {
    if (hasAutoSearched.current) return;
    const vValue = getValues();

    if (
      flag === "OPD" &&
      (param_patient_id ?? 0) > 0 &&
      (patientDetails?.patient_id ?? 0) > 0 &&
      patientDetails?.ssn &&
      (!vValue.atc_search_result?.patient_details)
    ) {
      hasAutoSearched.current = true;
      isSearchFromQuery.current = true;

      reset({
        ...defaultValue,
        tgl_btn_bill_type: "OPD",
        atc_search_result: {
          search_flag: "registration",
          patient_details: {
            patient_id: patientDetails.patient_id,
            ssn: patientDetails.ssn,
            registation_no: patientDetails.ssn,
          },
        },
      });

      onHandleFilterClick();

    }
    else if (
      flag === "IPD" &&
      (patientDetails?.patient_encounter_id ?? 0) > 0 &&
      (param_patient_encounter_id ?? 0) > 0 &&
      (!admissionNumber || admissionNumber === "") &&
      (!vValue.atc_search_result?.patient_details)
    ) {
      hasAutoSearched.current = true;
      isSearchFromQuery.current = true;

      reset({
        ...defaultValue,
        tgl_btn_bill_type: "IPD",
        atc_search_result: {
          search_flag: "admission",
          patient_details: {
            patient_encounter_id: patientDetails?.patient_encounter_id,
            admission_number: patientDetails?.admission_number,
          },
        },
      });

      onHandleFilterClick();

    }

  }, [
    patientDetails,
    flag,
    param_patient_id,
    param_patient_encounter_id,
    admissionNumber,
    getPatientDetails

  ]);


  React.useEffect(() => {
    if (!flag) return;

    const timer = setTimeout(() => {
      setValue("tgl_btn_bill_type", flag);
    }, 0);

    return () => {
      clearTimeout(timer);
    };
  }, [flag, setValue]);

  React.useEffect(() => {
    fClearAll();
    const params = new URLSearchParams(searchParams.toString());
    params.set("flag", billTypeWatch ?? "");

    if (billTypeWatch === "OPD") {
      params.set("patient_id", "");
    }

    if (billTypeWatch === "IPD") {
      params.set("patient_encounter_id", "");
    }

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }, [billTypeWatch]);

  const fClearAll = (isNewClick?: boolean) => {
    lastSearchRef.current = "";

    console.log('billTypeWatch--', billTypeWatch, getValues().tgl_btn_bill_type);

    reset({
      ...defaultValue,
      tgl_btn_bill_type: billTypeWatch,
      atc_search_result: {
        search_flag:
          billTypeWatch === "IPD"
            ? "admission"
            : "registration",
        patient_details: null,
      },
    });
    if (isNewClick) {
      updateQueryString(true);
    }

    clearAll && clearAll();
  };

  const buttonSx: SxProps = {
    minHeight: "24.8px",
    height: "24.8px",
  };

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS} xs={12}>
        <Grid xs={12} sm={2.3} md={1.8} lg={1.1}>
          <ToggleButtonGroupRF
            name="tgl_btn_bill_type"
            label={"Bill Type"}
            isRequired
            variant={"soft"}
            color="success"
            togglesx={{
              display: "flex",
              flex: "1 1 auto",
              "& .MuiButton-root": {
                flexGrow: 1,
              },
            }}
            size="sm"
          >
            <Button value="IPD" size="sm">
              IPD
            </Button>

            <Button value="OPD" size="sm">
              OPD
            </Button>
          </ToggleButtonGroupRF>
        </Grid>

        {billTypeWatch === "OPD" && (
          <React.Fragment>
            <Grid xs={12} sm={2.4} md={2.3} lg={1.3}>
              <DatePickerRF
                name="dt_from_date"
                label="From Date"
                maxDate={toDateWatch}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid xs={12} sm={2.4} md={2.3} lg={1.3}>
              <DatePickerRF
                name="dt_to_date"
                label="To Date"
                minDate={fromDateWatch}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid xs={12} sm={2.5} md={2.5} lg={3}>
              <PatientSearchRF
                apiFn={() => {
                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=REGISTRATION`;
                }}
                sx={{ width: "100%" }}
                name="atc_search_result"
                showmsg="Registration No."
                label="Patient"
                Flag="registration"
                startdisabled={true}
                top={5}
              />
            </Grid>
          </React.Fragment>
        )}

        {billTypeWatch === "IPD" && (
          <Grid xs={12} sm={6} md={3} lg={3}>
            <PatientSearchRF
              apiFn={() => {
                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&flag=SUGGEST&installation_id=1&top=10&reference_number=FOR_ADMISSION`;
              }}
              name="atc_search_result"
              showmsg="Admission No."
              suggestionData={true}
              label="Patient"
              Flag="FOR_ADDMITTED_ADMISSION"
              startdisabled={true}
              top={5}
            />
          </Grid>
        )}

        <Grid
          xs={12}
          sm={billTypeWatch === "IPD" ? 3 : 2}
          md={3}
          lg={2}
          sx={{
            display: "flex",
            justifyContent: { xs: "center" },
            alignItems: 'flex-end'
          }}
        >
          <Stack
            spacing={{ xs: 5, sm: 2 }}
            direction={"row"}
            sx={{
              justifyContent: { xs: "center", sm: "left" },
            }}
          >
            <Button
              title="Search"
              size="sm"
              color="primary"
              startDecorator={<SearchIcon></SearchIcon>}
              sx={buttonSx}
              loading={isLoading ?? false}
              onClick={() => { onHandleFilterClick(uuidv4()) }}
            >
              SEARCH
            </Button>

            <IconButton
              title="Clear All"
              variant="soft"
              color="danger"
              sx={buttonSx}
              onClick={() => {
                fClearAll(true);
              }}
            >
              <ClearAllIcon></ClearAllIcon>
            </IconButton>
          </Stack>
        </Grid>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Emr_patient_mrd_filter_sgm);
Emr_patient_mrd_filter_sgm.displayName = "Emr_patient_mrd_filter_sgm";
