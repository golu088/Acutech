"use client";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputRF from "@acutech_lib/InputRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SaveIcon from "@mui/icons-material/Save";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchParams } from "next/navigation";
import Emr_intravenous_infusion_sheet_from_segment from "./emr_intravenous_infusion_sheet_form_segment";
import {
  GetPatientIntravenousInfusionChartDetailEP,
  InsertUpdatePatientIntravenousInfusionChartEP,
} from "@acutech_WEP_FORMS/EMR/emr_intravenous_infusion_sheet_formWEB/emr_intravenous_infusion_sheet_formWEB";

import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useCheckAuthentication } from "../../../../../_hooks/useAuthentication";
import Emr_intravenous_infusion_sheet_form_segment from "./emr_intravenous_infusion_sheet_form_segment";
import { useMediaQuery } from "@mui/material";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

type IintravenousRef = {
  bindData(data: JSON): boolean;
  getData(): JSON;
  crearAll(): boolean;
};
interface IProps {
  userPermission: IPermissionData | undefined;
}

const Emr_intravenous_infusion_sheet_form_section = (props: IProps) => {
  const intravenousRef = React.useRef<IintravenousRef>(null);
  const [segmentProperties, setSegmentProperty] = React.useState({
    patient_encounter_id: 0,
    patient_id: 0,
    admin_number: "",
    isloading: false,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const searchParams = useSearchParams();
  const doctorId = searchParams.get("doctor_id");
  const patient_encounter_id = Number("");

  const formMethods = useForm({
    defaultValues: {
      registration_number: "",
    },
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isfusionChartLoading,
    error: fusionChartError,
    data: fusionChartList,
    isFetching: isfusionChartFetching,
    refetch: fusionCharRefetch,
    isError: isfusionChartError,
  } = useQuery({
    queryKey: ["ProgressSheetDetails", segmentProperties?.patient_encounter_id],

    queryFn: async () => {
      return await GetPatientIntravenousInfusionChartDetailEP(
        segmentProperties?.patient_encounter_id,
      );
    },
  });
  const handleonSearch = () => {
    const admission_number = getValues("registration_number");
    setSegmentProperty((prev) => ({
      ...prev,
      admin_number: admission_number,
      patient_encounter_id: 0,
    }));
  };

  const [patientDetail, setPatientsDetail] = React.useState<
    IPatientTemplateRes1
  >();
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: any) => {
      setPatientsDetail(vPatientData);
      setSegmentProperty((prev) => ({
        ...prev,
        patient_encounter_id: vPatientData.patient_encounter_id,
        patient_id: vPatientData.patient_id,
      }));
    },
    [],
  );

  const intravenousInfo = async () => {
    setSegmentProperty((prev) => ({ ...prev, isloading: true }));
    if (segmentProperties.patient_encounter_id != undefined) {
      var intravenousDetails = await intravenousRef.current?.getData();

      const json_patient_intravenous_infusion_chart: any = [
        {
          ...intravenousDetails,
          patient_encounter_id: segmentProperties.patient_encounter_id,
          patient_id: segmentProperties.patient_id,
          // patient_room_id:4
        },
      ];
      console.log(
        "json_patient_intravenous_infusion_chart",
        json_patient_intravenous_infusion_chart,
      );

      const intravenousInfusionChart = {
        json_patient_intravenous_infusion_chart: JSON.stringify(
          json_patient_intravenous_infusion_chart,
        ),

        status: true,
        user_id: 1,
        session_id: "1",
        language_id: 0,
        location_id: 0,
        installation_id: 0,
        org_id: 0,
        json_filter: "",
      };

      try {
        /// setSegmentProperty({ ...segmentProperties, isSaving: true });

        await InsertUpdatePatientIntravenousInfusionChartEP(
          intravenousInfusionChart,
        ).then(async (res) => {
          if (res.action == "success") {
            let action = res.action;
            fusionCharRefetch();

            toast[action as "success"](res.title);
          } else {
            toast.error(
              //"Somethig went wrong. Please try Again.111",
              res.data.message,
            );
          }

          //setSegmentProperty({ ...segmentProperties, isSaving: false });
        });
      } catch (error) {
        /// setSegmentProperty({ ...segmentProperties, isSaving: false });
        toast.error("Somethig went wrong. Please try Again");
      }
    } else {
      toast.warning("Admission number can not be blank");
    }
    setSegmentProperty((prev) => ({ ...prev, isloading: false }));
  };

  const isXs = useMediaQuery("(max-width:575.98px)");
  const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
  const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
  const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
  const isXl = useMediaQuery("(min-width:1200px)");

  const width = isXs
    ? "98%"
    : isSm
    ? "100%"
    : isMd
    ? "90%"
    : isLg || isXl
    ? "75%"
    : "auto";
  var marginRight = "auto";
  if (width == "90%") {
    marginRight = "10px";
  }
  return (
    <FormProvider {...formMethods}>
      {" "}
      <Box
        className="box"
        sx={{
          width: { xs: "98%", sm: "90%", md: "90%", lg: "80%", xl: "70%" },
          marginRight: marginRight,
        }}
        borderRadius={"4px"}
        margin={"0 auto"}
      >
        {/* <LayoutSet1
      title="Intravenous  Sheet " */}
        <LayoutSet2
          sx={{ height: "unset", margin: "unset" }}
          title={
            Number(patientDetail?.patient_id) > 0
              ? patientDetail?.patient_name
              : "Intravenous  Sheet"
          }
          subtitle={
            <>
              <Typography>
                {patientDetail?.admission_number && (
                  <Tooltip arrow title={"Admission Number"}>
                    <span>{patientDetail?.admission_number}</span>
                  </Tooltip>
                )}
                {patientDetail?.admission_date && (
                  <>
                    {" | "}
                    <Tooltip arrow title={"Admission Date"}>
                      <span>{patientDetail?.admission_date}</span>
                    </Tooltip>
                  </>
                )}
                {patientDetail?.billing_number && (
                  <>
                    {" | "}
                    <Tooltip arrow title={"Billing Number"}>
                      <span>{patientDetail?.billing_number}</span>
                    </Tooltip>
                  </>
                )}
              </Typography>
            </>
          }
          widgetIcon={
            patientDetail?.gender?.toUpperCase() == "MALE" ? (
              <SVG_Male_Icon fontColor="#077263" />
            ) : patientDetail?.gender?.toUpperCase() == "FEMALE" ? (
              <SVG_Female_Icon fontColor="#077263" />
            ) : !patientDetail?.gender ? (
              <Image
                width={20}
                height={20}
                alt="Patient"
                src="/images/patient_img.svg"
              />
            ) : (
              <Image
                width={20}
                height={20}
                alt="Patient"
                src="/images/patient_img.svg"
              />
            )
          }
          toolbar={
            <Stack direction={"row"}>
              <Stack direction={"column"}>
                <InputRF
                  size="sm"
                  placeholder=""
                  name="registration_number"
                  sx={{
                    //  fontSize: "12px",
                    //  marginLeft: "10px",
                    //  minHeight: "3vh",
                    //  maxHeight: "25px",
                    width: { md: "150px", xs: "100px" },
                  }}
                  // color="primary"
                  endDecorator={
                    <IconButton onClick={handleonSearch}>
                      {<SearchIcon sx={{ ...iconSize_15px }} />}
                    </IconButton>
                  }
                ></InputRF>
              </Stack>

              {/* <InputRF sx={{ width: '100%', height: '20px' }}
                                     // disabled={segmentProperties.isDisable} 
                                      label="Name"
                                      name="registration_ssn_number" ></InputRF> */}
            </Stack>
          }
        >
          <Fds_patient_admitted_details_segment1
            patient_id={0}
            patient_encounter_id={
              segmentProperties.patient_encounter_id
                ? Number(segmentProperties.patient_encounter_id)
                : 0
            }
            doctor_id={doctorId ? Number(doctorId) : 0}
            admission_number={segmentProperties.admin_number}
            handleGetpatientDetail={handleGetpatientDetail}
            // ref={patientRef}
          ></Fds_patient_admitted_details_segment1>
        </LayoutSet2>
        <LayoutSet1
          sx={{
            justifyItems: "center",
            paddingTop: "2px",
            paddingBottom: "0px",
            paddingLeft: { xs: "2px", sm: "10px" },
            paddingRight: { xs: "2px", sm: "10px" },
          }}
          title=""
          subtitle="Intravenous Details"
          toolbar={
            <Button
              loading={segmentProperties.isloading}
              loadingPosition="start"
              size="sm"
              sx={{
                fontSize: "12px",
                marginLeft: "8px",
                minHeight: "3vh",
                maxHeight: "25px",
              }}
              color="primary"
              startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}
              onClick={() => intravenousInfo()}
            >
              Save
            </Button>
          }
        >
          <Grid xs={12} sm={12} md={12}>
            <Emr_intravenous_infusion_sheet_form_segment
              ref={intravenousRef}
              fusionChartList={fusionChartList?.data ?? []}
            ></Emr_intravenous_infusion_sheet_form_segment>
          </Grid>
        </LayoutSet1>
      </Box>
    </FormProvider>
  );
};
export default React.memo(Emr_intravenous_infusion_sheet_form_section);
