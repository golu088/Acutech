"use client";
import * as React from "react";
import {
  Avatar,
  Box,
  Grid,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import BusinessIcon from "@mui/icons-material/Business";
import { useQuery } from "@tanstack/react-query";
import { GetSponsorDetailTemplateOneEP } from "@acutech_WEP_FORMS/BMS/bms_customersWEB/bms_customersWEB";
import { ISponsorDetailOne } from "@acutech_WEP_FORMS/BMS/bms_customersWEB/Ibms_customersWEB";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";

export interface ISponsorDetailOneRes {
  customer_location_id: number;
  customer_id: number;
  customer_location_name?: string;
  customer_name?: string;
  customer_type?: string;
}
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
interface IProps {
  customer_id?: number;
  customer_location_id?: number;
  AvtarSection?: boolean,
  AddressSection?: boolean,
  handleGetsponsorDetail?: (sponsordetail: ISponsorDetailOneRes) => void;
  corporate?: (
    sponsor_display_name: string,
    sponsor_number: string,
    sponsor_type: string,
    location_name: string
  ) => void;
  forceSmallScreen?: boolean
}

const CustomTypograpgy = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxStack,
    sxValue,
  }: {
    label: string;
    value?: string;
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
          sx={{ ...commonStyle, minWidth: "80px", color: "black", ...sxLabel }}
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
  }
);
const HCS_sponsor_details_template_segment = ({
  ref,
  customer_id,
  handleGetsponsorDetail,
  customer_location_id,
  AddressSection = true,
  AvtarSection = true,
  forceSmallScreen = false,
  corporate,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const isSmall = forceSmallScreen ? true : false;

  const [isLoading, setLoading] = React.useState(false);
  const [SponsorDetails, setSponsorDetails] = React.useState<
    ISponsorDetailOne
  >();
  const skeletonCSS: SxProps = {
    ...skeleton1CSS,
    minHeight: "75px",
    maxHeight: "115px",
  };
  const {
    isLoading: isDataLoading,
    error: error,
    data: SponsorDetailsData,
    isFetching: isFetching,
    isError: isError,
  } = useQuery({
    // queryKey: ["SponsorDetails1", customer_id, Number(customer_location_id)],
    queryKey: ["SponsorDetails1", customer_id, Number(customer_location_id)],
    enabled: customer_id != null && customer_location_id != null,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetSponsorDetailTemplateOneEP(
        customer_id ?? 0,
        Number(customer_location_id) ?? 0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  console.log("sposnor", customer_id, customer_location_id);

  React.useEffect(() => {
    const sponsordetail =
      Array.isArray(SponsorDetailsData?.data) &&
        SponsorDetailsData?.data.length > 0
        ? SponsorDetailsData.data[0]
        : null;
    if (sponsordetail) {
      setSponsorDetails(sponsordetail);
    }

    setLoading((isError || isDataLoading) && !sponsordetail);
    handleGetsponsorDetail &&
      handleGetsponsorDetail(sponsordetail);
  }, [
    isDataLoading,
    SponsorDetailsData,
    isError,
    customer_id,
    customer_location_id,
  ]);
  React.useEffect(() => {
    if (corporate) {
      corporate(
        SponsorDetails?.customer_name ?? "",
        SponsorDetails?.customer_number ?? "",
        SponsorDetails?.customer_type ?? "",
        SponsorDetails?.add_line1 ?? ""
      );
    }
  }, [
    corporate,
    SponsorDetails?.customer_name,
    SponsorDetails?.customer_number,
    SponsorDetails?.customer_type,
    SponsorDetails?.add_line1,
  ]);
  return (
    <>
      {!isDataLoading &&
        (isError ||
          !Array.isArray(SponsorDetailsData?.data) ||
          SponsorDetailsData?.data.length === 0) ? (
        <Box display={"flex"} justifyContent={"center"}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            {SponsorDetailsData?.action !== "success"
              ? "Data Not Found"
              : "Something wrong happened"}
          </Typography>
        </Box>
      ) : (
        <Grid
          container
          spacing={0.3}
          alignItems={"center"}
          flexDirection={isSmall ? "column-reverse" : { xs: "column-reverse", md: "row" }}
        // flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
        >
          <Grid xs={12} md={isSmall ? 12 : 10.7} container sx={{ display: "flex" }}>
            <Grid xs={12} sm={12} md={isSmall ? 12 : 4.5} paddingRight={"8px"} sx={{ display: "flex", flexGrow: 1 }}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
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
                        <BusinessIcon
                          sx={{
                            ...iconSize_13px,
                          }}
                        />
                      }
                      component="label"
                    >
                      {SponsorDetails?.customer_name}
                    </Typography>
                  </Grid>
                  <Grid container xs={12}>
                    {/* {SponsorDetails?.customer_name && ( */}
                    <Grid xs={12}>
                      <Tooltip arrow title="Sponsor Name" placement="top-start">
                        <CustomTypograpgy
                          label="Sponsor Name"
                          value={SponsorDetails?.customer_name as string}
                        ></CustomTypograpgy>
                      </Tooltip>
                    </Grid>
                    {/* )} */}
                  </Grid>
                  {/* {SponsorDetails?.customer_display_name && ( */}
                  <Grid xs={12}>
                    <Tooltip
                      arrow
                      title="Sponsor Display Name"
                      placement="top-start"
                    >
                      <CustomTypograpgy
                        label="Sponsor Display Name"
                        value={SponsorDetails?.customer_display_name as string}
                      ></CustomTypograpgy>
                    </Tooltip>
                  </Grid>
                  {/* )} */}
                  {/* {SponsorDetails?.customer_type && ( */}
                  <Grid xs={12}>
                    <Tooltip arrow title="Sponsor Type" placement="top-start">
                      <CustomTypograpgy
                        label="Sponsor Type"
                        value={SponsorDetails?.customer_type as string}
                      ></CustomTypograpgy>
                    </Tooltip>
                  </Grid>
                  {/* )} */}
                  {/* {SponsorDetails?.customer_number && ( */}
                  <Grid xs={12}>
                    <Tooltip arrow title="Sponsor Number" placement="top-start">
                      <CustomTypograpgy
                        label="Sponsor No."
                        value={SponsorDetails?.customer_number}
                      ></CustomTypograpgy>
                    </Tooltip>
                  </Grid>
                  {/* )} */}
                </Grid>
              </Skeleton>
            </Grid>
            {AddressSection && (
              <Grid
                xs={12}
                sm={12}
                md={isSmall ? 12 : 7.5}
                sx={{
                  ...gridBorder,
                  borderTopColor: { xs: "#20a6bb", md: isSmall ? "#20a6bb" : "transparent" },
                  borderRightColor: isSmall ? "transparent" : { xs: "transparent", md: "#20a6bb" },
                  // borderRightColor: { xs: "transparent", md: "#20a6bb" },
                  paddingRight: "3px",
                }}
              >
                <Grid container xs={12}>
                  <Skeleton
                    variant="overlay"
                    animation="wave"
                    loading={isLoading}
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
                      <Grid xs={12} md={12}>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            fontWeight: "bold",
                            textAlign: "left",
                            color: "#20a6bb",
                          }}
                          startDecorator={
                            <LocationOnIcon
                              sx={{
                                ...iconSize_13px,
                              }}
                            />
                          }
                        >
                          Address
                        </Typography>
                      </Grid>
                      {/* {SponsorDetails?.customer_location_name && ( */}
                      <Grid xs={12} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip
                          arrow
                          title="Location Name"
                          placement="top-start"
                        >
                          <CustomTypograpgy
                            label="Location Name"
                            value={SponsorDetails?.customer_location_name}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                      {/* {SponsorDetails?.add_line1 && ( */}
                      <Grid xs={12} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip arrow title="Address1" placement="top-start">
                          <CustomTypograpgy
                            label="Address1"
                            value={SponsorDetails?.add_line1}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                      {/* {SponsorDetails?.add_line2 && ( */}
                      <Grid xs={12} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip arrow title="Address2" placement="top-start">
                          <CustomTypograpgy
                            label="Address2"
                            value={SponsorDetails?.add_line2}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                      {/* {SponsorDetails?.add_line3 && ( */}
                      {/* <Grid xs={12} sm={6} md={6} >
                                            <Tooltip arrow title="Address3" placement="top-start">
                                                <CustomTypograpgy label='Address3' value={SponsorDetails?.add_line3}></CustomTypograpgy>
                                            </Tooltip>
                                        </Grid> */}
                      {/* )} */}
                      {/* {SponsorDetails?.city_name && ( */}
                      <Grid xs={6} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip arrow title="City" placement="top-start">
                          <CustomTypograpgy
                            label="City"
                            value={SponsorDetails?.city_name}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                      {/* {SponsorDetails?.state_name && ( */}
                      <Grid xs={6} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip arrow title="State" placement="top-start">
                          <CustomTypograpgy
                            label="State"
                            value={SponsorDetails?.state_name}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                      {/* {SponsorDetails?.district_name && ( */}
                      <Grid xs={6} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip arrow title="District" placement="top-start">
                          <CustomTypograpgy
                            label="District"
                            value={SponsorDetails?.district_name}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                      {/* {SponsorDetails?.zip && ( */}
                      <Grid xs={6} sm={6} md={isSmall ? 12 : 6}>
                        <Tooltip arrow title="PINCode" placement="top-start">
                          <CustomTypograpgy
                            label="PINCode"
                            value={SponsorDetails?.zip}
                          ></CustomTypograpgy>
                        </Tooltip>
                      </Grid>
                      {/* )} */}
                    </Grid>
                  </Skeleton>
                </Grid>
              </Grid>)}
          </Grid>
          {AvtarSection && (
            <Grid
              xs={12}
              // md={1.2}
              md={isSmall ? 12 : 1.2}
              sx={{
                marginTop: isSmall ? "10px" : "0px",
                // borderTopColor: { xs: "transparent" },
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
                    alignItems: "center",
                    marginBottom: { xs: "20px", sm: "0px" },
                  }}
                >
                  <Skeleton variant="circular" loading={isLoading}>
                    {SponsorDetails?.customer_name
                      ? SponsorDetails.customer_name.substring(0, 2).toUpperCase()
                      : ""}
                  </Skeleton>
                </Avatar>
              </Box>
            </Grid>)}
        </Grid>
      )}
    </>
  );
};
export default React.memo(HCS_sponsor_details_template_segment);
HCS_sponsor_details_template_segment.displayName =
  "HCS_sponsor_details_template_segment";
CustomTypograpgy.displayName = "CustomTypograpgy";
