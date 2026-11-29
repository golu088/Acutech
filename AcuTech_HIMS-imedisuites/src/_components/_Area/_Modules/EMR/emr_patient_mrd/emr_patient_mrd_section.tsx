"use client";
import * as React from "react";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { Grid, Stack, Tooltip, Typography } from "@mui/joy";
import Emr_patient_mrd_filter_sgm from "./emr_patient_mrd_filter_sgm";
import Emr_patient_mrd_medication_sgm from "./emr_patient_mrd_medication_sgm";
import Emr_patient_mrd_pathology_sgm from "./Emr_patient_mrd_pathology_sgm";
import Emr_patient_mrd_radiology_sgm from "./Emr_patient_mrd_radiology_sgm";
import Emr_patient_mrd_dynamic_sgm from "./emr_patient_mrd_dynamic_sgm";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import {
  IInvestigationParam,
  IMrdFilterDefaultValue,
  IMrdInvestigation,
  IMrdOnSearch,
} from "./iemr_patient_mrd";
import { useQuery } from "@tanstack/react-query";
import {
  GetPatientMRDInvestigationDetailsEP,
  GetPatientMRDVitalDetailsEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/emr_patient_mrdWEB";
import { v4 as uuidv4 } from "uuid";
import Emr_patient_mrd_vital_sgm from "./emr_patient_mrd_vital_sgm";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IPatientMrdSecProps {
  admission_number: string;
  flag?: string;
  userPermission: IPermissionData | undefined;
  param_patient_encounter_id?: number;
  param_patient_id?: number;
}

const Emr_patient_mrd_section = ({
  admission_number,
  flag,
  userPermission,
  param_patient_id,
  param_patient_encounter_id
}: IPatientMrdSecProps) => {
  const [segmentProperties, setSegmentProperties] = React.useState({
    isFilterButtonLoading: false,
    refresToken: "",
  });

  const [filterData, setFilterData] = React.useState<
    IMrdOnSearch | undefined
  >();

  const [patientDetails, setPatientDetails] = React.useState<
    IPatientTemplateRes1 | IPatientRegDetailsTem1 | null
  >();

  const [pathologyList, setPathologyList] = React.useState<
    IMrdInvestigation[]
  >();
  const [radiologyList, setRadiologyList] = React.useState<
    IMrdInvestigation[]
  >();


  const { data: investigationList, refetch: invesigationRefetch, isLoading } = useQuery({
    queryKey: ["EmrMrdInvesigation", filterData?.uid],
    refetchOnWindowFocus: false,
    enabled: Boolean(filterData?.tgl_btn_bill_type && filterData?.tgl_btn_bill_type !== ""),
    queryFn: async () => {
      return await GetPatientMRDInvestigationDetailsEP(
        filterData?.txt_admission_number ?? "",
        filterData?.txt_registration_number ?? "",
        "",
        filterData?.txt_booking_number ?? "",
        0,
        0,
        filterData?.dt_from_date?.toLocaleString() ?? "",
        filterData?.dt_to_date?.toLocaleString() ?? "",
        0,
        true,
        5,
        1,
        filterData?.tgl_btn_bill_type,
        0,
        "",
        0,
        3,
        "",
      );
    },
  });

  React.useEffect(() => {
    setSegmentProperties((prev) => ({ ...prev, isFilterButtonLoading: isLoading }))
  }, [isLoading])

  const { data: vitalResultList, refetch: vitalRefetch } = useQuery({
    queryKey: ["mrdVvitalResultList", filterData?.uid],
    refetchOnWindowFocus: false,
    enabled: Boolean(filterData?.tgl_btn_bill_type && filterData?.tgl_btn_bill_type !== ""),
    queryFn: async () => {
      const vData = await GetPatientMRDVitalDetailsEP(
        filterData?.txt_admission_number ?? "",
        filterData?.txt_registration_number ?? "",
        "",
        filterData?.txt_booking_number ?? "",
        0,
        0,
        filterData?.dt_from_date?.toLocaleString() ?? "",
        filterData?.dt_to_date?.toLocaleString() ?? "",
        0,
        true,
        5,
        1,
        filterData?.tgl_btn_bill_type,
        0,
        "",
        0,
        3,
        "",
      );

      if (vData && vData?.data && vData?.data[0] && vData?.data[0].results) {
        return vData?.data[0].results;
      } else {
        return {};
      }
    },
  });

  React.useEffect(() => {
    const invData = investigationList?.data;

    const vPathology = invData?.filter(
      (x: IMrdInvestigation) =>
        x?.code === "Pathology" && x?.results?.length && x?.results?.length > 0,
    );
    const vRadiology = invData?.filter(
      (x: IMrdInvestigation) =>
        x?.code === "Radiology" && x?.results?.length && x?.results?.length > 0,
    );

    setPathologyList(vPathology);
    setRadiologyList(vRadiology);
  }, [investigationList?.data]);

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      //  onHandleSaveButton();
    } else if (flag === "NEW") {
      onHandleNewButtonClick();
    }
  };

  const isEncounterIdAvailable: boolean = (patientDetails &&
    patientDetails?.patient_encounter_id &&
    patientDetails?.patient_encounter_id > 0) as boolean;
  const isDoctorIdAvailable: boolean = (patientDetails &&
    patientDetails?.doctor_id &&
    patientDetails?.doctor_id > 0) as boolean;

  const onHandleNewButtonClick = () => {
    if (isEncounterIdAvailable && isDoctorIdAvailable) {
      const path = `/EMR/Eprescription?doctor_id=${patientDetails?.doctor_id ??
        0}&patient_encounter_id=${patientDetails?.patient_encounter_id ??
        0}&prescription_detail_id=0&flag=IPD`;
      window.open(path, "_blank");
    }
  };

  const lastFilterRef = React.useRef("");

  const onHandleFilterBn = (filterData: IMrdFilterDefaultValue) => {

    const {
      uid,
      ...compareData
    } = filterData;


    const currentFilter = JSON.stringify(compareData);

    if (lastFilterRef.current === currentFilter) {
      return;
    }

    lastFilterRef.current = currentFilter;

    setFilterData(filterData);

  };
  const handleGetpatientDetail = React.useCallback(
    (pData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
      setPatientDetails(pData);
    },
    [],
  );

  const onHandleLoading = React.useCallback(
    ({ isLoading }: { isLoading: boolean }) => {
      setSegmentProperties({
        ...segmentProperties,
        isFilterButtonLoading: isLoading,
      });
    },
    [],
  );

  const clearAll = React.useCallback(() => {
    setFilterData({ uid: uuidv4() });
    setPatientDetails(null);
  }, []);

  console.log('param_patient_id-pp-', filterData);


  return (
    <React.Fragment>
      <Stack sx={{ flexDirection: "column", gap: "12px" }}>
        <ActionContainer renderFilters={undefined} renderMain={undefined}>
          <Stack about="actionstack" sx={headerStackFluid1CSS}>
            <Emr_patient_mrd_filter_sgm
              flag={flag}
              admissionNumber={admission_number}
              isLoading={segmentProperties?.isFilterButtonLoading ?? false}
              clearAll={clearAll}
              onHandleFilterBn={onHandleFilterBn}
              param_patient_encounter_id={param_patient_encounter_id}
              param_patient_id={param_patient_id}
              patientDetails={patientDetails as IPatientTemplateRes1 & IPatientRegDetailsTem1}
            ></Emr_patient_mrd_filter_sgm>

            {/* {filterData?.tgl_btn_bill_type === "IPD" && (
              <Stack minWidth={"80px"} about="Hello">
                <ButtonContainer
                  P_ButtonSet={{
                    isNewVisible: isEncounterIdAvailable,
                  }}
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                ></ButtonContainer>
              </Stack>
            )} */}
          </Stack>
        </ActionContainer>

        <Grid container sx={containerSpacing1CSS}>
          <Grid xs={12}>
            {(filterData?.tgl_btn_bill_type ?? flag) === "IPD" ? (
              // <LayoutSet1 title={"Patient Details"}>
              <LayoutSet2
                sx={{ height: "unset", margin: "unset" }}
                title={
                  Number(patientDetails?.patient_id) > 0
                    ? patientDetails?.patient_name
                    : "Patients Details"
                }
                subtitle={
                  <>
                    <Typography>
                      {patientDetails?.admission_number && (
                        <Tooltip arrow title={"Admission Number"}>
                          <span>{patientDetails?.admission_number}</span>
                        </Tooltip>
                      )}
                      {patientDetails?.admission_date && (
                        <>
                          {" | "}
                          <Tooltip arrow title={"Admission Date"}>
                            <span>{patientDetails?.admission_date}</span>
                          </Tooltip>
                        </>
                      )}
                      {patientDetails?.billing_number && (
                        <>
                          {" | "}
                          <Tooltip arrow title={"Billing Number"}>
                            <span>{patientDetails?.billing_number}</span>
                          </Tooltip>
                        </>
                      )}
                    </Typography>

                    <React.Fragment>
                      {patientDetails?.admission_number && (
                        <React.Fragment>
                          <Tooltip arrow title={"Admission Number"}>
                            <span style={{ fontWeight: "bold" }}>{patientDetails?.admission_number}</span>
                          </Tooltip>
                          {" "}
                          ( <Tooltip arrow title={"Admission Date"}>
                            <span style={{ fontWeight: "bold" }}>{patientDetails?.admission_date}</span>
                          </Tooltip>)
                        </React.Fragment>
                      )}

                      {patientDetails?.customer_number && (
                        <>
                          {" | "}
                          <Tooltip arrow title={"Company Name"}>
                            <Typography>
                              <span style={{ fontWeight: "bold" }}>{patientDetails?.customer_name}</span>
                              {" "}
                              (<span style={{ fontWeight: "bold" }}>{patientDetails?.customer_number}</span>)
                            </Typography>
                          </Tooltip>

                        </>
                      )}

                      {patientDetails?.bed_number && (
                        <>
                          {" | "}
                          <Tooltip arrow title={"Bed Number ( Category )"}>
                            <Typography>
                              <span style={{ fontWeight: "bold" }}>{patientDetails?.bed_number}</span>
                              {" "}
                              (<span style={{ fontWeight: "bold" }}>{patientDetails?.facility_name}</span>)
                            </Typography>

                          </Tooltip>

                        </>
                      )}
                    </React.Fragment>
                  </>
                }
                widgetIcon={
                  patientDetails?.gender?.toUpperCase() == "MALE" ? (
                    <SVG_Male_Icon fontColor="#077263" />
                  ) : patientDetails?.gender?.toUpperCase() == "FEMALE" ? (
                    <SVG_Female_Icon fontColor="#077263" />
                  ) : !patientDetails?.gender ? (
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
              >
                <Fds_patient_admitted_details_segment1
                  handleGetpatientDetail={handleGetpatientDetail}
                  admission_number={filterData?.txt_admission_number}
                  patient_encounter_id={param_patient_encounter_id}
                  // onHandleLoading={onHandleLoading}
                  reafresToken={
                    filterData?.uid ?? segmentProperties?.refresToken
                  }
                ></Fds_patient_admitted_details_segment1>
              </LayoutSet2>
            ) : (
              // <LayoutSet1 title="Patient Details">
              <LayoutSet2
                sx={{ height: "unset", margin: "unset" }}
                title={
                  Number(patientDetails?.patient_id) > 0
                    ? patientDetails?.patient_name
                    : "Patient Details"
                }
                subtitle={
                  <>
                    <Typography>
                      {patientDetails?.registration_number && (
                        <Tooltip arrow title={"Registration Number"}>
                          <span>{patientDetails?.registration_number}</span>
                        </Tooltip>
                      )}
                      {patientDetails?.registration_date && (
                        <>
                          {" | "}
                          <Tooltip arrow title={"Registration Date"}>
                            <span>{patientDetails?.registration_date}</span>
                          </Tooltip>
                        </>
                      )}
                      {patientDetails?.billing_number && (
                        <>
                          {" | "}
                          <Tooltip arrow title={"Billing Number"}>
                            <span>{patientDetails?.billing_number}</span>
                          </Tooltip>
                        </>
                      )}
                    </Typography>


                  </>
                }
                widgetIcon={
                  patientDetails?.gender?.toUpperCase() == "MALE" ? (
                    <SVG_Male_Icon fontColor="#077263" />
                  ) : patientDetails?.gender?.toUpperCase() == "FEMALE" ? (
                    <SVG_Female_Icon fontColor="#077263" />
                  ) : !patientDetails?.gender ? (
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
              >
                <Fds_patient_registration_details_segment2
                  ssn={(param_patient_id ?? 0) > 0 ? '' : filterData?.txt_registration_number}
                  patient_id={param_patient_id}
                  //  onHandleLoading={onHandleLoading}
                  reafresToken={filterData?.uid}
                  handleGetpatientDetail={handleGetpatientDetail}
                ></Fds_patient_registration_details_segment2>


              </LayoutSet2>
            )}
          </Grid>

          {vitalResultList && vitalResultList?.length > 0 && (
            <Grid xs={12}>
              <Emr_patient_mrd_vital_sgm
                filterData={filterData}
                vitalResultList={vitalResultList}
              ></Emr_patient_mrd_vital_sgm>
            </Grid>
          )}

          <Grid xs={12}>
            <Emr_patient_mrd_dynamic_sgm
              filterData={filterData}
            ></Emr_patient_mrd_dynamic_sgm>
          </Grid>

          {radiologyList && radiologyList?.length > 0 && (
            <Grid xs={12}>
              <Emr_patient_mrd_radiology_sgm
                radiologyList={radiologyList}
              ></Emr_patient_mrd_radiology_sgm>
            </Grid>
          )}

          {pathologyList && pathologyList?.length > 0 && (
            <Grid xs={12}>
              <Emr_patient_mrd_pathology_sgm
                pathologyList={pathologyList}
                filterData={filterData}
              ></Emr_patient_mrd_pathology_sgm>
            </Grid>
          )}

          <Grid xs={12}>
            <Emr_patient_mrd_medication_sgm
              filterData={filterData}
            ></Emr_patient_mrd_medication_sgm>
          </Grid>
        </Grid>
      </Stack>
    </React.Fragment>
  );
};

export default React.memo(Emr_patient_mrd_section);
