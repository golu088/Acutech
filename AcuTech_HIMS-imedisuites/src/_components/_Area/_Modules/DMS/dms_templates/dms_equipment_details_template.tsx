"use client";
import * as React from "react";
import { SxProps } from "@mui/joy/styles/types";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import {
  Avatar,
  Box,
  Grid,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import {
  SVG_Equipment_Icon,
  SVG_Requisition_Icon,
} from "../../../_Svgs/CustomSvg";
import { useQuery } from "@tanstack/react-query";
import { GetRequisitionCollectionEquipmentListEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { error } from "console";
import { GetEquipmentDetailsEP } from "@acutech_WEP_GLOBAL/DMS/dms_machines_detailWEB/dms_machines_detailWEB";

const gridBorder: SxProps = {
  borderLeftColor: { xs: "transparent", md: "#20a6bb" },
  borderRightColor: "transparent",
  borderTopColor: { xs: "#20a6bb", md: "transparent" },
  borderBottomColor: "transparent",
  borderWidth: "0.5px",
  borderStyle: "solid",
  padding: "0px",
  paddingLeft: "8px",
  paddingRight: "8px",
  paddingTop: { xs: "8px", md: "0px" },
};
//reqisition_line_id api data fetch in this id
//equipment_id '10/05/2024 10:30 AM',
interface IProps {
  machineId: number;
  handleGetpatientDetail?: ((vPatientData: any) => void) | undefined;
}
const EquipmentDetail = [
  {
    Equipment_Name: "Sterilizers",
    Modal_Number: "p6774y",
    Serial_Number: "23455",
    Manufacturer: "3005",
    Requisition_No: "632656132qd32",
    Requisition_Date: "10/05/2024 10:30 AM",
    Requisition_Status: "Approved",
    Requisition_By: "Dr.Rishi mehta",
  },
];
// const CustomLabel = React.memo(
//     ({
//         label,
//         value,
//         tooltip,
//     }: {
//         label: string;
//         value: string;
//         tooltip: string;
//     }) => {
//         return (
//             <Tooltip arrow title={tooltip}>
//                 <Typography
//                     startDecorator={label}
//                     endDecorator={
//                         <FormLabelAT
//                             sx={{
//                                 fontSize: "11px",
//                                 fontWeight: "600",
//                             }}
//                         >
//                             {value}
//                         </FormLabelAT>
//                     }
//                     sx={{
//                         fontSize: "11.5px",
//                         fontWeight: "500",
//                     }}
//                 >
//                     :
//                 </Typography>
//             </Tooltip>
//         );
//     }
// );
const CustomTypograpgy = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxStack,
    sxValue,
  }: {
    label: string;
    value: string;
    sxLabel?: SxProps;
    sxStack?: SxProps;
    sxValue?: SxProps;
  }) => {
    const commonStyle: SxProps = {
      fontSize: "11px",
      fontWeight: "bold",
    };

    return (
      <Stack
        direction={"row"}
        spacing={0.4}
        sx={{
          alignSelf: "flex-start",
          ...sxStack,
        }}
      >
        <Typography
          sx={{ ...commonStyle, minWidth: "95px", color: "black", ...sxLabel }}
          level="body-xs"
        >
          {label}
        </Typography>
        <Typography
          sx={{ ...commonStyle, minWidth: "5px", color: "black" }}
          level="body-xs"
        >
          :
        </Typography>
        <Typography
          sx={{ ...commonStyle, color: "#000000d4", ...sxValue }}
          level="body-xs"
        >
          {value}
        </Typography>
      </Stack>
    );
  },
);
const Dms_equipment_details_template = ({
  ref,
  machineId,

  handleGetpatientDetail,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(false);
  const skeletonCSS: SxProps = {
    ...skeleton1CSS,
    minHeight: "75px",
    maxHeight: "115px",
  };
  const {
    data: newreqData,
    refetch: ReqOnSearch,
    isLoading: equipLoaing,
    isFetching: isreqFetching,
    error: isError,
  } = useQuery({
    enabled: machineId > 0,
    queryKey: ["newReqKey", machineId],
    queryFn: async () => {
      return await GetEquipmentDetailsEP(machineId, true, 5, 1);
    },
  });
  React.useEffect(() => {
    const vPatientDetails = newreqData?.data[0];

    setLoading((isError || equipLoaing) && !vPatientDetails);

    handleGetpatientDetail &&
      handleGetpatientDetail({
        ...vPatientDetails,
      });
    setLoading((isError || equipLoaing) && !vPatientDetails);
  }, [equipLoaing, newreqData]);
  const selectedEquipmentData = newreqData?.data[0];
  console.log("newreqData", newreqData);

  return (
    <>
      <Box display={"flex"} justifyContent={"center"}>
        <Typography
          sx={{
            fontWeight: "bold",
            fontSize: "15px",
          }}
        ></Typography>
      </Box>
      <Grid
        container
        spacing={0.3}
        alignItems={"center"}
        flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
      >
        <Grid xs={12} md={10.7} container>
          <Grid xs={12} sm={12} md={6} paddingRight={"8px"}>
            <Skeleton
              variant="overlay"
              animation="wave"
              loading={equipLoaing}
              sx={skeletonCSS}
            >
              <Grid
                container
                spacing={0.3}
                xs={11}
                sx={{
                  minHeight: "110px",
                  maxHeight: "110px",
                }}
              >
                <Grid xs={12}>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      textAlign: "left",
                      color: "#20a6bb",
                    }}
                    startDecorator={
                      <SVG_Equipment_Icon fontColor="#077263" fontSize="xs" />
                    }
                    component="label"
                  >
                    Equipment Details
                  </Typography>
                </Grid>
                <Grid container xs={12}>
                  {newreqData?.data?.machine_item_name && (
                    <Grid xs={12}>
                      <Tooltip
                        arrow
                        title="Equipment Name"
                        placement="top-start"
                      >
                        <CustomTypograpgy
                          label="Equipment Name"
                          value={`${newreqData?.data?.machine_item_name}`}
                        ></CustomTypograpgy>
                      </Tooltip>
                    </Grid>
                  )}
                </Grid>
                {newreqData?.data?.machine_item_code && (
                  <Grid xs={12}>
                    {/* <CustomLabel
                                            tooltip="Modal Number"
                                            label='Modal Number'
                                            value={`${selectedEquipmentData?.Modal_Number}`}></CustomLabel> */}
                    <Tooltip arrow title="Modal Number" placement="top-start">
                      <CustomTypograpgy
                        label="Modal Number"
                        value={`${newreqData?.data?.machine_item_code}`}
                      ></CustomTypograpgy>
                    </Tooltip>
                  </Grid>
                )}
                {/* {selectedEquipmentData?.Serial_Number && ( */}
                <Grid xs={12}>
                  <Tooltip arrow title="Serial Number" placement="top-start">
                    <CustomTypograpgy
                      label="Serial Number"
                      value={"9576"}
                      // value={`${selectedEquipmentData?.Serial_Number}`}
                    ></CustomTypograpgy>
                  </Tooltip>
                </Grid>
                {/* )} */}
                {/* {selectedEquipmentData?.Manufacturer && ( */}
                <Grid xs={12}>
                  <Tooltip arrow title="Manufacturer" placement="top-start">
                    <CustomTypograpgy
                      label="Manufacturer"
                      value={"64546"}
                      // value={`${selectedEquipmentData?.Manufacturer}`}
                    ></CustomTypograpgy>
                  </Tooltip>
                </Grid>
                {/* )} */}
              </Grid>
              {/* </Box> */}
            </Skeleton>
          </Grid>
          <Grid
            xs={12}
            sm={12}
            md={6}
            sx={{
              ...gridBorder,
              borderRightColor: { xs: "transparent", md: "#20a6bb" },
              paddingRight: "3px",
            }}
          >
            <Grid container xs={12}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={equipLoaing}
                sx={{
                  ...skeletonCSS,
                }}
              >
                <Grid
                  container
                  spacing={0.3}
                  xs={11}
                  sx={{
                    minHeight: "110px",
                    maxHeight: "110px",
                  }}
                >
                  <Grid xs={12}>
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                      startDecorator={
                        <SVG_Requisition_Icon
                          fontColor="#077263"
                          fontSize="xs"
                        />
                      }
                    >
                      Requisition Detail
                    </Typography>
                  </Grid>
                  <Grid container xs={12}>
                    {selectedEquipmentData?.requisition_no && (
                      <Grid xs={12}>
                        <Tooltip
                          arrow
                          title="Requisition No"
                          placement="top-start"
                        >
                          <CustomTypograpgy
                            label="Requisition No"
                            value={`${selectedEquipmentData?.requisition_no}`}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                    )}
                  </Grid>
                  {selectedEquipmentData?.requisition_date && (
                    <Grid xs={12}>
                      <Tooltip
                        arrow
                        title="Requisition Date & Time"
                        placement="top-start"
                      >
                        <CustomTypograpgy
                          label="Req. Date & Time"
                          value={isParseDateFormatter(
                            `${selectedEquipmentData?.requisition_date}` as unknown as Date,
                            GlobalDateTimeFormat(),
                          )}
                        ></CustomTypograpgy>
                      </Tooltip>
                    </Grid>
                  )}
                  {selectedEquipmentData?.requisition_status && (
                    <Grid xs={12}>
                      <Tooltip
                        arrow
                        title="Requisition Status"
                        placement="top-start"
                      >
                        <CustomTypograpgy
                          label="Req. Status"
                          value={`${selectedEquipmentData?.requisition_status}`}
                        ></CustomTypograpgy>
                      </Tooltip>
                    </Grid>
                  )}
                  {/* {selectedEquipmentData?.employee_name && ( */}
                  <Grid xs={12}>
                    <Tooltip arrow title="Requisition By" placement="top-start">
                      <CustomTypograpgy
                        label="Requisition By"
                        value={`${selectedEquipmentData?.employee_name}`}
                      ></CustomTypograpgy>
                    </Tooltip>
                  </Grid>

                  {/* )} */}
                </Grid>
              </Skeleton>
            </Grid>
          </Grid>
        </Grid>
        <Grid
          xs={12}
          md={1.2}
          sx={{
            borderTopColor: { xs: "transparent" },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              alignSelf: "center",
            }}
          >
            <Avatar
              sx={{
                bgcolor: "rgb(189, 189, 189)",
                color: "#ffffff",
                width: 70,
                height: 70,
                fontSize: "14px",
                fontWeight: 400,
                marginBottom: { xs: "20px", sm: "0px" },
              }}
            >
              <Skeleton variant="circular" loading={equipLoaing}>
                {"AB"}
              </Skeleton>
            </Avatar>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default React.memo(Dms_equipment_details_template);
Dms_equipment_details_template.displayName = "Dms_equipment_details_template";
CustomTypograpgy.displayName = "CustomTypograpgy";
