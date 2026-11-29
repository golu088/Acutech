"use client";
import * as React from "react";
import { Box, Divider, Stack, Typography } from "@mui/joy";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { IDisplayMonitorTopbar } from "./Iemr_display_monitor";

interface IProp {
  topbarData?: IDisplayMonitorTopbar;
}

const Emr_display_monitor_topbar_segment = ({ topbarData }: IProp) => {
  // Live date / time so the display monitor always shows current info
  const [dateTime, setDateTime] = React.useState<Date>(new Date());
  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentDate = dateTime.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
  const currentWeekday = dateTime.toLocaleDateString(undefined, {
    weekday: "long",
  });
  const currentTime = dateTime.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  const logoBg = topbarData?.logo_bg ?? "#31A8F0";

  return (
    <Box
      sx={{
        height: "7.5%",
        minHeight: 20,
        display: "flex",
        alignItems: "center",
        px: 2,
        borderRadius: "4px 4px 0 0",
        background: "var(--Main-Header-Background)",
        color: "#fff",
        flexShrink: 0,
      }}
    >

      <Box
        sx={{
          width: "24%",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: "8px",
            background: logoBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.4rem",
          }}
        >
          {topbarData?.logo_text ?? "+"}
        </Box>

        <Box>
          <Typography
            sx={{
              color: logoBg,
              fontWeight: 900,
              fontSize: "clamp(1rem, 1.5vw, 1.5rem)",
              lineHeight: 1,
            }}
          >
            {topbarData?.hospital_short_name ?? "ACUTECH"}
            <Box
              component="span"
              sx={{
                color: "#80C53D",
                ml: 0.5,
              }}
            >
              {topbarData?.hospital_full_name ?? "HOSPITAL"}
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#fff",
              opacity: 0.85,
              fontSize: "clamp(.55rem, .7vw, .75rem)",
            }}
          >
            {topbarData?.tagline ?? "Care with Compassion"}
          </Typography>
        </Box>
      </Box>


      <Typography
        level="h1"
        sx={{
          flex: 1,
          textAlign: "center",
          color: "#fff",
          fontWeight: 900,
          fontSize: "clamp(1.6rem, 3vw, 3.2rem)",
          letterSpacing: ".02em",
          whiteSpace: "nowrap",
        }}
      >
        {topbarData?.display_title ?? "OPD TOKEN DISPLAY"}
      </Typography>


      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="flex-end"
        sx={{
          width: "24%",
        }}
      >
        <Box display={"flex"}>
          <CalendarMonthIcon sx={{ mr: 0.5, verticalAlign: "middle" }} />
          <Box>
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 700,
                fontSize: "clamp(.65rem, .9vw, .9rem)",
              }}
            >

              {currentDate}
            </Typography>
            <Typography
              sx={{
                paddingTop: "3px",
                color: "#fff",
                opacity: 0.9,
                fontSize: "clamp(.55rem, .80vw, .80rem)",
              }}
            >
              {currentWeekday}
            </Typography></Box>
        </Box>

        <Divider orientation="vertical" sx={{ height: 38 }} />

        <Typography
          sx={{
            color: "#fff",
            fontWeight: 800,
            fontSize: "clamp(1rem, 1.5vw, 1.5rem)",
            whiteSpace: "nowrap",
          }}
        >
          <AccessTimeIcon sx={{ mr: 0.5, verticalAlign: "middle" }} />
          {currentTime}
        </Typography>
      </Stack>
    </Box>
  );
};

export default React.memo(Emr_display_monitor_topbar_segment);
Emr_display_monitor_topbar_segment.displayName =
  "Emr_display_monitor_topbar_segment";
