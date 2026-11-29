"use client";
import * as React from "react";
import { Box, Typography } from "@mui/joy";
import { IDisplayMonitorAnnouncement } from "./Iemr_display_monitor";

interface IProp {
  announcements?: IDisplayMonitorAnnouncement[];
  // Optional override for the "now serving" call-out in the center of the bar
  nowToken?: string;
  nowPatient?: string;
  chamberName?: string;
}

const Emr_display_monitor_announcement_segment = ({
  announcements = [],
  nowToken = "A-125",
  nowPatient = "Rahul Sharma",
  chamberName = "Chamber 01",
}: IProp) => {
  const primaryAnnouncement = React.useMemo(() => {
    if (announcements && announcements.length > 0) {
      return announcements[0].message;
    }
    return "";
  }, [announcements]);

  // Build the center call-out message:
  //   "Token A-125 (Rahul Sharma), Please proceed to Chamber 01"
  const centerMessage = React.useMemo(() => {
    if (primaryAnnouncement && primaryAnnouncement !== "") {
      return primaryAnnouncement;
    }
    return `Token ${nowToken} (${nowPatient}), Please proceed to ${chamberName}`;
  }, [primaryAnnouncement, nowToken, nowPatient, chamberName]);

  // Highlight the token / patient sub-strings in yellow when using the fallback
  const highlightFallback =
    !primaryAnnouncement || primaryAnnouncement === "";

  return (
    <Box
      sx={{
        height: "8%",
        minHeight: 58,
        border: "1px solid rgba(255,255,255,.6)",
        borderRadius: "8px",
        display: "grid",
        gridTemplateColumns: "250px 1fr 280px",
        alignItems: "center",
        px: 2,
        background: "var(--Main-Header-Background)",
        color: "#fff",
        flexShrink: 0,
      }}
    >
      <Typography
        sx={{
          color: "#FFD429",
          fontWeight: 900,
          fontSize: "clamp(.8rem, 1.1vw, 1.15rem)",
        }}
      >
        📢 ANNOUNCEMENT
      </Typography>

      <Typography
        sx={{
          textAlign: "center",
          color: "#fff",
          fontWeight: 600,
          fontSize: "clamp(.8rem, 1.1vw, 1.15rem)",
        }}
      >
        {highlightFallback ? (
          <>
            Token{" "}
            <Box component="span" sx={{ color: "#FFD429", fontWeight: 900 }}>
              {nowToken}
            </Box>
            {" ("}
            <Box component="span" sx={{ color: "#FFD429", fontWeight: 900 }}>
              {nowPatient}
            </Box>
            {"), Please proceed to "}
            <Box component="span" sx={{ color: "#FFD429", fontWeight: 900 }}>
              {chamberName}
            </Box>
          </>
        ) : (
          <>{centerMessage}</>
        )}
      </Typography>

      <Typography
        sx={{
          textAlign: "right",
          fontSize: "clamp(.65rem, .9vw, .9rem)",
          color: "#fff",
        }}
      >
        Thank you for your patience ❤️
      </Typography>
    </Box>
  );
};

export default React.memo(Emr_display_monitor_announcement_segment);
Emr_display_monitor_announcement_segment.displayName =
  "Emr_display_monitor_announcement_segment";
