import * as React from "react";
import { Avatar, Box, Grid, Skeleton, Typography } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import {
  IPopupGrid,
  ISetupPriceTempleteTabsDetails,
} from "./Ibms_item_price_list_entry_form";

interface IHeaderData {
  item_id: number;
  item_name: string | null;
  item_code: string | null;
  display_name: string | null;
  department_group_name: string | null;
  department_name: string | null;
  uom_code: string | null;
  primary_uom_id: number | null;
  is_ipd_saleable: string | null;
  is_opd_saleable: string | null;
  tense_with_data: IPopupGrid[];
}

interface IProps {
  tab_setup_templete_details: ISetupPriceTempleteTabsDetails;
  popupFacility: IHeaderData;
  popFacilityError: boolean;
  isPopuploading: boolean;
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

const Bms_price_set_up_header_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const fontStyle: SxProps = { fontSize: "11px", fontWeight: "bold" };
  const formAtStyle: SxProps = { width: "78px", fontSize: "11px" };
  console.log("skeleton1CSS", props.popupFacility);
  const skeletonCSS: SxProps = {
    ...skeleton1CSS,
    minHeight: "80px",
  };

  const tab_setup_templete_details = props?.tab_setup_templete_details;
  const columns = props?.tab_setup_templete_details?.columns;
  const isLoading = props.isPopuploading;
  console.log("ColDef[]", isLoading);
  const isFormError = props.popFacilityError;
  const popupFacility = props.popupFacility;

  return (
    <React.Fragment>
      {/* ---Page comment by sandeep on 29 June 2024 have to change by lalit getting build error */}

      {!isLoading && (isFormError || !props.popupFacility) ? (
        <Box display={"flex"} justifyContent={"center"}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            {!props?.popupFacility
              ? "Data Not Found"
              : "Something wrong happened"}
          </Typography>
        </Box>
      ) : (
        <Grid
          container
          spacing={0.3}
          alignItems={"center"}
          flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
        >
          <Grid xs={12} md={10.5} container>
            <Grid xs={12} md={3} paddingInline={"8px"}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
                  display={"flex"}
                  sx={{
                    "&[data-first-child]": {
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    },
                    flexDirection: "column",
                  }}
                >
                  {columns?.lbl_item_name?.column_visibility && (
                    <Typography
                      sx={{
                        color: "#20a6bb",
                        fontSize: "11px",
                        fontWeight: "bold",
                      }}
                      component="label"
                    >
                      {columns?.lbl_item_name?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.item_name}
                  </Typography>
                  {columns?.lbl_item_display_name?.column_visibility && (
                    <Typography
                      sx={{
                        color: "#20a6bb",
                        fontSize: "11px",
                        fontWeight: "bold",
                      }}
                      component="label"
                    >
                      {columns?.lbl_item_display_name?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.display_name}
                  </Typography>
                </Box>
              </Skeleton>
            </Grid>
            <Grid xs={12} md={3} sx={{ ...gridBorder, paddingRight: "3px" }}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
                  sx={{
                    "&[data-first-child]": {
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    },
                    flexDirection: "column",
                  }}
                >
                  {columns?.lbl_item_code?.column_visibility && (
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                    >
                      {columns?.lbl_item_code?.column_display_name_1}
                    </Typography>
                  )}
                  <Grid xs={12}>
                    <Box lineHeight={2} minHeight={"14px"}>
                      <Typography fontSize={11} lineHeight={1}>
                        {popupFacility?.item_code}
                      </Typography>
                    </Box>
                  </Grid>
                  {columns?.lbl_department_group?.column_visibility && (
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                    >
                      {columns?.lbl_department_group?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.department_group_name}
                  </Typography>
                  <Grid
                    container
                    xs={12}
                    sx={{
                      marginTop: "3px",
                    }}
                  ></Grid>
                </Box>
              </Skeleton>
            </Grid>

            <Grid xs={12} md={3} sx={{ ...gridBorder, paddingRight: "3px" }}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
                  sx={{
                    "&[data-first-child]": {
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    },
                    flexDirection: "column",
                  }}
                >
                  {columns?.lbl_department?.column_visibility && (
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                    >
                      {columns?.lbl_department?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.department_name}
                  </Typography>
                  {columns?.lbl_primary_uom?.column_visibility && (
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                    >
                      {columns?.lbl_primary_uom?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.uom_code}
                  </Typography>
                  <Grid
                    container
                    xs={12}
                    sx={{
                      marginTop: "3px",
                    }}
                  ></Grid>
                </Box>
              </Skeleton>
            </Grid>
            <Grid xs={12} md={3} sx={{ ...gridBorder, paddingRight: "3px" }}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
                  sx={{
                    "&[data-first-child]": {
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    },
                    flexDirection: "column",
                  }}
                >
                  {columns?.lbl_ipd_saleable?.column_visibility && (
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                    >
                      {columns?.lbl_ipd_saleable?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.is_ipd_saleable}
                  </Typography>
                  {columns?.lbl_opd_saleable?.column_visibility && (
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#20a6bb",
                      }}
                    >
                      {columns?.lbl_opd_saleable?.column_display_name_1}
                    </Typography>
                  )}
                  <Typography fontSize={11}>
                    {popupFacility?.is_opd_saleable}
                  </Typography>
                  <Grid
                    container
                    xs={12}
                    sx={{
                      marginTop: "3px",
                    }}
                  ></Grid>
                </Box>
              </Skeleton>
            </Grid>
          </Grid>

          <Grid
            xs={12}
            md={1.45}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              ...gridBorder,
              borderTopColor: { xs: "transparent" },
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
                {popupFacility?.item_name
                  ? popupFacility?.item_name?.charAt(0) +
                    popupFacility?.item_name?.charAt(1)
                  : ""}
              </Skeleton>
            </Avatar>
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  );
};

export default React.memo(Bms_price_set_up_header_segment);
Bms_price_set_up_header_segment.displayName = "Bms_price_set_up_header_segment";
