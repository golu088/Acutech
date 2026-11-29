//@ts-ignore
//@ts-nocheck

import * as React from "react";
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Sheet,
  Stack,
  Theme,
  Typography,
} from "@mui/joy";

import CallToActionOutlinedIcon from "@mui/icons-material/CallToActionOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";

import WidgetsIcon from "@mui/icons-material/Widgets";
import { SxProps } from "@mui/joy/styles/types";
interface Props {
  title?: string | null;
  subtitle?: React.ReactNode;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  sx?: SxProps;
  showDivider?: boolean;
  ChildIsGrid?: boolean;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyContainer?: React.ReactNode;
  emptyMessage?: React.ReactNode;
  emptyMode?: "EMPTY" | "SUCCESS";
  titleSx?: SxProps<Theme>;
  widgetIcon?: React.ReactNode;

  containerSx?: SxProps<Theme>;
  toolbarSx?: SxProps<Theme>;
  titleContainerSx?: SxProps<Theme>;
}

const LayoutSet3: React.FC<Props> = ({
  title,
  subtitle,
  children,
  toolbar,
  sx,
  showDivider = true,
  ChildIsGrid = false,
  isLoading = false,
  isEmpty = false,
  emptyMessage = "No data found",
  emptyMode = "EMPTY",
  titleSx,
  widgetIcon,
  containerSx,
  toolbarSx,
  titleContainerSx,
}: Props) => {
  return (
    <Sheet
      variant="soft"
      about="LayoutSet1"
      color="primary"
      size="sm"
      sx={{
        minHeight: isEmpty === true ? 150 : isLoading === true ? 100 : 20,
        // padding: ".5rem 1rem",
        height: ChildIsGrid === true ? `calc(100% - 12px)` : "100%",

        borderRadius: "8px",
        // border: "1px solid #64b5f67a",
        pb: 1,
        // backgroundColor: "#f7f7f7b8",
        // backgroundColor: "#e8f9fd33",
        backgroundColor: "#fafafa",
        ...sx,
      }}
    >
      {" "}
      <React.Fragment>
        <Box
          sx={{
            //pt: 1,
            position:
              isLoading === true || isEmpty === true ? "relative" : "unset",
            height: "cal(100% - 1px)",
            display: isLoading === true || isEmpty === true ? "flex" : "unset",
            width: "100%",
          }}
        >
          {isLoading === true ? (
            <Box
              sx={{
                minWidth: 64,
                minHeight: 64,
                p: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "absolute",
                width: "100%",
                background: "#ffffff",
                zIndex: 1,
                alignSelf: "center",
                top: 0,
                height: "calc(100% - 45px)",
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <React.Fragment>
              {isEmpty === true ? (
                <Box
                  sx={{
                    minWidth: 64,
                    minHeight: 64,

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "absolute",
                    width: "100%",
                    background: "#ffffff",
                    zIndex: 1,
                    alignSelf: "center",
                    top: 0,
                    height: "100%",
                    // height: "calc(100% - 45px)",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    {emptyMode === "SUCCESS" ? (
                      <ThumbUpIcon></ThumbUpIcon>
                    ) : (
                      <CallToActionOutlinedIcon></CallToActionOutlinedIcon>
                    )}

                    <Typography level="body-md" component="div" color="neutral">
                      {emptyMessage}
                    </Typography>
                  </Box>
                </Box>
              ) : (
                <React.Fragment></React.Fragment>
              )}
            </React.Fragment>
          )}
          <Box
            sx={{
              visibility:
                isLoading === true || isEmpty === true ? "hidden" : undefined,
              mt: "3px",
              pl: "12px",
              pr: "8px",
              ...containerSx,
            }}
          >
            {children}
          </Box>
        </Box>
      </React.Fragment>
    </Sheet>
  );
};

export default React.memo(LayoutSet3);
