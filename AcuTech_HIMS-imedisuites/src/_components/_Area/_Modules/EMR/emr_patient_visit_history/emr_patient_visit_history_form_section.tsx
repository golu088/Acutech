"use client";
import * as React from "react";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

import LayoutSet1 from "../../../../_Layouts/LayoutSet1";

import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";

import { useQuery } from "@tanstack/react-query";
import {
  GetPatientMRDInvestigationDetailsEP,
  GetPatientMRDVitalDetailsEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/emr_patient_mrdWEB";
import { v4 as uuidv4 } from "uuid";

import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import {
  IMrdFilterDefaultValue,
  IMrdInvestigation,
} from "../emr_patient_mrd/iemr_patient_mrd";
import Emr_patient_visit_history_filter_sgm from "./emr_patient_visit_history_filter_sgm";
import Emr_patient_visit_history_list_box from "./emr_patient_visit_history_list_box";
import { IvisitHistoryFilterDefaultValue } from "./Iemr_patient_visit_history";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

interface IPatientVisitSecProps {
  reg_number: string;
  flag?: string;
  userPermission: IPermissionData | undefined;
}

const Emr_patient_visit_history_form_section = ({
  reg_number,
  flag,
}: IPatientVisitSecProps) => {
  const [segmentProperties, setSegmentProperties] = React.useState({
    isFilterButtonLoading: false,
    refresToken: "",
  });

  const [filterData, setFilterData] = React.useState<
    IvisitHistoryFilterDefaultValue | undefined
  >();

  const [patientDetails, setPatientDetails] = React.useState<
    IPatientRegDetailsTem1
  >();

  const onHandleFilterBn = (filterData: IMrdFilterDefaultValue) => {
    debugger;
    console.log("filterData", filterData);
    setSegmentProperties({
      ...segmentProperties,
      isFilterButtonLoading: true,
      refresToken: uuidv4(),
    });
    setFilterData(filterData);
  };
  console.log("reg_number", reg_number, filterData);
  const onHandleLoading = React.useCallback(
    ({ isLoading }: { isLoading: boolean }) => {
      setSegmentProperties({
        ...segmentProperties,
        isFilterButtonLoading: isLoading,
      });
    },
    [],
  );
  const handleGetpatientDetail = React.useCallback(
    (vdata: IPatientRegDetailsTem1) => {
      setPatientDetails(vdata);
    },
    [],
  );

  const clearAll = React.useCallback(() => {
    // setFilterData({ uid: uuidv4() });
  }, []);

  return (
    <React.Fragment>
      <Stack sx={{ flexDirection: "column", gap: "12px" }}>
        <ActionContainer renderFilters={undefined} renderMain={undefined}>
          <Stack about="actionstack" sx={headerStackFluid1CSS}>
            <Emr_patient_visit_history_filter_sgm
              flag={"OPD"}
              reg_number={reg_number}
              isLoading={segmentProperties?.isFilterButtonLoading ?? false}
              clearAll={clearAll}
              onHandleFilterBn={onHandleFilterBn}
            ></Emr_patient_visit_history_filter_sgm>
          </Stack>
        </ActionContainer>

        <Grid container>
          <Grid xs={12}>
            {/* <LayoutSet1 title="Patient Details"> */}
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
                ssn={filterData?.txt_registration_number}
                onHandleLoading={onHandleLoading}
                handleGetpatientDetail={handleGetpatientDetail}
                reafresToken={filterData?.uid}
              ></Fds_patient_registration_details_segment2>
            </LayoutSet2>
          </Grid>

          <Grid xs={12}>
            <Emr_patient_visit_history_list_box
              patientDetails={patientDetails}
            ></Emr_patient_visit_history_list_box>
          </Grid>
        </Grid>
      </Stack>
    </React.Fragment>
  );
};

export default React.memo(Emr_patient_visit_history_form_section);
