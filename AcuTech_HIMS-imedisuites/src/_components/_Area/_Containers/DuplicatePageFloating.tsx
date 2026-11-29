
//@ts-nocheck
//@ts-ignore

import * as React from "react";

import Sheet from "@mui/joy/Sheet";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import Button from "@mui/joy/Button";
import Divider from "@mui/joy/Divider";
import Box from "@mui/joy/Box";

import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import WysiwygIcon from '@mui/icons-material/Wysiwyg';


import {
  useFloating,
  offset,
  flip,
  shift, arrow,
  autoUpdate,
  FloatingArrow,
} from "@floating-ui/react";

export default function DuplicatePageFloating({
  open,
  anchorEl,
  pageData,
  onDismiss,
  handleWebPageOnCloseSidebar,
  eL,
  forDuplicatePage = 1
}) {

  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, placement, middlewareData, context } = useFloating({
    placement: "right-start",

    middleware: [
      offset(12),
      flip(),
      shift({
        padding: 20,
      }),
      arrow({
        element: arrowRef,
      }),
    ],

    whileElementsMounted: autoUpdate,
  });

  React.useEffect(() => {
    if (anchorEl) {
      refs.setReference(anchorEl);
    }
  }, [anchorEl]);

  if (!open) return null;
  const staticSide = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right",
  }[
    placement.split("-")[0]
  ];
  const handleReload = () => {
    window.location.href = window.location.pathname;
  };

  const handleNewTab = () => {
    if (!pageData) return;

    const url = pageData.web_page_url.startsWith("/")
      ? pageData.web_page_url
      : `/${pageData.web_page_url}`;

    window.open(url, "_blank");

    onDismiss?.();
  };

  const openInSameWindow = () => {
    debugger;
    if (!pageData) return;
    if (handleWebPageOnCloseSidebar && eL) {
      handleWebPageOnCloseSidebar(eL, pageData);
    }

    onDismiss?.();
  }
  return (
    <Sheet
      ref={refs.setFloating}
      style={floatingStyles}

      variant="outlined"
      sx={{
        width: forDuplicatePage === 1 ? 360 : 440,
        borderRadius: "20px",
        overflow: "visible",
        boxShadow: "xl",
        bgcolor: "background.surface",
        zIndex: 99999,
        borderColor: "divider", backdropFilter: "blur(16px)",
        animation: "floatingFade .18s ease",

        "@keyframes floatingFade": {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },


      }}
    >

      <FloatingArrow
        ref={arrowRef}
        context={context}
        fill="#FDF0E1"
        stroke="#f3ca9c"
        strokeWidth={1}
      />

      {/* Header */}
      <Sheet
        sx={{
          p: .1,
          background:
            "linear-gradient(135deg, rgba(255,183,77,0.18), rgba(255,152,0,0.05))",
        }}
      >
        <Stack
          direction="row"
          spacing={.5}
          alignItems="center"
        >

          {forDuplicatePage === 1 ? (<Sheet
            sx={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "warning.softBg",
            }}
          >
            <WarningRoundedIcon color="warning" />
          </Sheet>) : (
            <Sheet
              sx={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "primary.softBg",
              }}

            >
              <InfoRoundedIcon color="info" />
            </Sheet>
          )}

          <Box sx={{ gap: .5, display: "flex", flexDirection: "column" }}>
            <Typography level="title-sm" sx={{ "marginTop": "0.3rem" }}>
              {forDuplicatePage === 1 ? "Page Already Open" : "Open New Page"}
            </Typography>

            <Typography level="body-sm">
              {forDuplicatePage === 1 ? `The ${pageData?.web_page_name} is already open in same window` : ""}

            </Typography>
          </Box>
        </Stack>
      </Sheet>

      <Divider />

      {/* Body */}
      <Box sx={{ p: 2, pt: 1 }}>
        <Typography
          level="body-sm"
          sx={{
            mb: .5,
            color: "text.secondary",
          }}
        >
          {forDuplicatePage === 1 ? `Would you like to reload the ${pageData?.web_page_name}, open it in a new tab, or dismiss?` : `Open the ${pageData?.web_page_name} in a new tab / same window ?`}

        </Typography>

        <Stack direction="row" spacing={.5}>
          {forDuplicatePage === 1 ? (
            <Button
              fullWidth
              startDecorator={<RefreshRoundedIcon />}
              onClick={handleReload}
            >
              Reload
            </Button>) : (


            <Button
              fullWidth
              startDecorator={<WysiwygIcon />}
              onClick={openInSameWindow}
            >
              Same Window
            </Button>)}

          <Button
            fullWidth
            variant="soft"
            color="neutral"
            startDecorator={<OpenInNewRoundedIcon />}
            onClick={handleNewTab}
          >
            New Tab
          </Button>

          <Button
            fullWidth
            variant="soft"
            color="danger"
            onClick={onDismiss}
          >
            Dismiss
          </Button>
        </Stack>
      </Box>
    </Sheet>
  );
}