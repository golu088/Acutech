import React from "react";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Avatar, Box, Stack, Tooltip, Typography } from "@mui/joy";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { iconSize_13px } from "@acutech_appearance/iconSize";
interface IProps {
  Created_user?: string
  created_name?: string
  creation_date?: string

}
const User_by_detail_segments =
  (
    {
      ref,
      ...props
    }: IProps & {
      ref?: React.RefObject<unknown>;
    }
  ) => {



    return (

      <Box>


        <Stack
          direction={"row"}
          style={{
            alignItems: "center",
            justifyContent: "flex-start",
          }}
          sx={{
            bgcolor: "background.surface",
            mb: 2,
            borderRadius: "7px",
          }}
          spacing={0.5}
          boxShadow={"inherit"}
        //border={"solid"}
        >
          <Tooltip title={"Created BY"}>
            <Avatar
              sx={{
                bgcolor: "green",
                color: "#ffffff",
                width: 20,
                height: 20,
                fontSize: "11px",
                fontWeight: 400,
                alignItems: "center",
              }}
            >
              {props?.created_name
                ? props?.created_name?.charAt(0).toUpperCase()
                : ""}
            </Avatar>
          </Tooltip>

          <Stack
            marginBottom={""}
            direction={"column"}
            style={{ textAlign: "start" }}
          >
            <Tooltip title={`${props?.Created_user}`}>
              <Typography fontSize={8} fontWeight={"bold"}>
                {props.created_name}
              </Typography>
            </Tooltip>

            <Stack direction="row" gap={0.2}>
              <Tooltip title="creation date">
                <CalendarMonthIcon sx={{ ...iconSize_13px }} />
              </Tooltip>
              {/* <Typography >
                              {":"}
                            </Typography> */}
              <Typography fontSize={7} sx={{ width: "70px" }}>
                {props.creation_date}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Box>
    );
  };
export default React.memo(User_by_detail_segments);
User_by_detail_segments.displayName = "User_by_detail_segments";
