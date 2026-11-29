//@ts-ignore
//@ts-nocheck

/*
 * @Author: Sandeep Kumar
 * @Date: 2023-09-26 21:53:05
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-09-06 16:01:31
 */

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
  // title?:string ;
  title?: React.ReactNode | string | null;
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
  showToolbar?: boolean;
  footer?: React.ReactNode;
  footerSx?: SxProps<Theme>;
  showFooterDivider?: boolean;
}

const LayoutSet1: React.FC<Props> = ({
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
  showToolbar = true,
  footer,
  footerSx,
  showFooterDivider
}: Props) => {
  return (
    <Sheet
      variant="soft"
      about="LayoutSet1"
      color="primary"
      size="sm"
      sx={{
        boxShadow:
          "rgba(0, 0, 0, 0.133) 0px 1.6px 3.6px 0px, rgba(0, 0, 0, 0.11) 0px 0.3px 0.9px 0px",
        minHeight: isEmpty === true ? 150 : isLoading === true ? 100 : 20,
        // padding: ".5rem 1rem",
        height: ChildIsGrid === true ? `calc(100% - 12px)` : "100%",

        borderRadius: "8px",
        border: "1px solid #64b5f67a",
        pb: 1,
        // backgroundColor: "#f7f7f7b8",
        // backgroundColor: "#e8f9fd33",
        backgroundColor: "#fafafa",
        ...sx,
      }}
    >

      <React.Fragment>
        {showToolbar === true && (
          <React.Fragment>
            <Box
              className="ToolBarContainer"
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                pl: "12px",
                pr: "8px",
                pt: "2px",
                backgroundColor: "#ddecef",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-end",
                  alignSelf:
                    subtitle === undefined && toolbar !== undefined
                      ? "center"
                      : "center",
                }}
              >
                {widgetIcon && (
                  <Stack
                    sx={{
                      alignItems: "center",
                      alignSelf: "center",
                      pr: 1,
                      "& .MuiSvgIcon-root, & img": {
                        width: "0.9em",
                        height: ".9em",
                      },
                    }}
                  >
                    {widgetIcon}
                  </Stack>
                )}

                <Stack
                  sx={{
                    fontWeight: 500,
                    fontSize: "1.275rem",
                    display: "flex",
                    flexDirection: { xs: "colum", sm: "row" },
                    pt: 1,
                    pb: 0.5,
                    columnGap: { xs: 0, sm: 2 },
                    ...titleContainerSx,
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontWeight: 600,
                      lineHeight: 1,
                      fontSize: ".75rem",
                      color: "#007475",
                      mb:
                        subtitle === undefined && toolbar === undefined
                          ? 0.5
                          : undefined,
                      ...titleSx,
                    }}
                  >
                    {title}
                  </Typography>
                  <Typography
                    component="span"
                    sx={{
                      display: "flex",
                      fontWeight: 500,
                      my: 0,
                      fontSize: "0.65rem",
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? "rgb(255 255 255 / 66%)"
                          : "rgb(0 0 0 / 66%)",
                    }}
                  >
                    {title && title !== "" && (
                      <Typography
                        sx={{
                          display: {
                            xs: "none",
                            sm: subtitle ? "inline" : "none",
                          },
                        }}
                      >
                        {" "}
                        |{" "}
                      </Typography>
                    )}{" "}
                    {subtitle}
                  </Typography>
                </Stack>
              </Box>
              <Box
                sx={{
                  pb: subtitle === undefined && toolbar === undefined ? 0 : 0.5,
                  ...toolbarSx,
                }}
              >
                {toolbar}
              </Box>
            </Box>
            {showDivider ? (
              <Divider></Divider>
            ) : (
              <React.Fragment></React.Fragment>
            )}
          </React.Fragment>
        )}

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

          {footer && (
            <>
              {showFooterDivider && (
                <Divider />
              )}

              <Box
                sx={{
                  p: 0,
                  pt: 0.5,
                  flexShrink: 0,
                  backgroundColor: "#fafafa",
                  ...footerSx,
                }}
              >
                {footer}
              </Box>
            </>
          )}
        </Box>
      </React.Fragment>
    </Sheet>
  );
};

export default React.memo(LayoutSet1);
