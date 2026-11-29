//@ts-ignore
//@ts-nocheck
/*
 * @Author: Sandeep Kumar
 * @Date: 2023-09-26 23:26:13
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-09-06 16:00:58
 */

"use client";

import * as React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionGroup,
  AccordionSummary,
  Card,
  Sheet,
  Stack,
} from "@mui/joy";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CallToActionOutlinedIcon from "@mui/icons-material/CallToActionOutlined";
import { SxProps } from "@mui/joy/styles/types";
import { Box, Divider, Typography, CircularProgress } from "@mui/joy";

interface Props {
  title: React.ReactNode | string | null;
  subtitle?: React.ReactNode | string | null;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  sx?: SxProps;
  showDivider?: boolean;
  ChildIsGrid?: boolean;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyContainer?: React.ReactNode;
  emptyMessage?: React.ReactNode;
  expanded?: boolean;
  unmountOnExit?: boolean;
  toolbarSx?: SxProps;
  titleSx?: SxProps<Theme>;
  widgetIcon?: React.ReactNode;
  containerSx?: SxProps<Theme>;
  titleContainerSx?: SxProps<Theme>;
  about?: React.ReactNode;
  accordionSummaryClassName?: string;
  accordionSx?: SxProps;
  disabledExpendable?: boolean;
  containerClassName?: string;
  box1ClassName?: string;
  headerSx?: SxProps<Theme>;
  headerSx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
  layoutset_box1Sx?: SxProps<Theme>;
  handleOnExpendChange?: (x: boolean) => void;
}
const RippleEffect = ({ children, className, onClick }) => {
  const [ripples, setRipples] = React.useState([]);
  const containerRef = React.useRef(null);

  const createRipple = (e) => {
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const offsetX = e.clientX - rect.left - size / 2;
    const offsetY = e.clientY - rect.top - size / 2;

    const newRipple = {
      left: offsetX,
      top: offsetY,
      size: size,
    };

    setRipples((prev) => [...prev, newRipple]);

    // Remove ripple after animation duration
    setTimeout(() => {
      setRipples((prev) => prev.slice(1));
    }, 600); // Adjust to match animation duration
  };

  return (
    <Box
      className={`ripple-container ${className}`}
      ref={containerRef}
      onClick={(e) => {
        createRipple(e);
        if (onClick) onClick(e);
      }}
    >
      {ripples.map((ripple, index) => (
        <Typography
          key={index}
          className="ripple"
          sx={{
            left: ripple.left,
            top: ripple.top,
            width: ripple.size,
            height: ripple.size,
          }}
        ></Typography>
      ))}
      {children}
    </Box>
  );
};

const LayoutSet2 = ({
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
  expanded = false,
  unmountOnExit = true,
  toolbarSx,
  titleSx,
  widgetIcon,
  containerSx,
  titleContainerSx,
  about,
  accordionSummaryClassName,
  accordionSx,
  disabledExpendable = false,
  containerClassName,
  box1ClassName,
  headerSx,
  contentSx,
  layoutset_box1Sx,
  handleOnExpendChange,
}: Props) => {
  const [isExpended, setExpended] = React.useState<boolean>(expanded);
  const [rippleProps, setRippleProps] = React.useState({ x: 0, y: 0, size: 0 });

  React.useEffect(() => {
    setExpended(expanded);
  }, [expanded]);

  const handleClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    setRippleProps({ x, y, size });
  };
  return (
    <Sheet
      component={"div"}
      variant="soft"
      about="LayoutSet1"
      color="primary"
      size="sm"
      slotProps={{
        root: {
          about: about,
        },
      }}
      sx={{
        boxShadow:
          "rgba(0, 0, 0, 0.133) 0px 1.6px 3.6px 0px, rgba(0, 0, 0, 0.11) 0px 0.3px 0.9px 0px",

        borderRadius: "8px",
        border: "1px solid #64b5f67a",

        minHeight: isEmpty === true ? 20 : 20,
        height: ChildIsGrid === true ? `calc(100% - 12px)` : "100%",

        // backgroundColor: "#e8f9fd33",
        backgroundColor: "#fafafa",
        ...sx,
      }}
    >
      <AccordionGroup
        id="LayoutSet_2_AccordionGroup"
        transition={{
          initial: "0.3s ease-out",
          expanded: "0.2s ease",
        }}
        sx={{
          "--ListItem-paddingY": 0,
          "--ListItem-paddingX": 0,
          ...accordionSx,
        }}
      >
        <Accordion
          id="LayoutSet_2_Accordion"
          expanded={isExpended}
          onChange={(e, ev) => {
            if (disabledExpendable) {
              return;
            }

            if (
              e.target &&
              e?.target?.parentElement &&
              e.target?.parentElement?.attributes["name"] &&
              e.target?.parentElement?.attributes["name"].value ===
                "accordionToolbarContainer"
            ) {
              return;
            }
            if (
              e.target &&
              e?.target?.parentElement &&
              e.target?.parentElement?.attributes["about"] &&
              e?.target?.parentElement?.attributes["about"].value ===
                "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement?.attributes[
                "name"
              ] &&
              e.target?.parentElement?.parentElement?.parentElement?.attributes[
                "name"
              ].value === "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement?.attributes[
                "about"
              ] &&
              e.target?.parentElement?.parentElement?.parentElement?.attributes[
                "about"
              ].value === "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.attributes["name"] &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.attributes["name"].value ===
                "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.attributes["about"] &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.attributes["about"].value ===
                "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.attributes["name"] &&
              e.target.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.attributes["name"].value ===
                "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.attributes["about"] &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.attributes["about"].value ===
                "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.parentElement?.attributes[
                "about"
              ] &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.parentElement.attributes[
                "about"
              ].value === "accordionToolbarContainer"
            ) {
              return;
            }

            if (
              e.target &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.parentElement?.parentElement
                ?.parentElement &&
              e.target?.parentElement?.parentElement?.parentElement
                ?.parentElement?.parentElement?.parentElement?.parentElement
                ?.parentElement.attributes["about"] &&
              e.target.parentElement.parentElement.parentElement.parentElement
                .parentElement?.parentElement?.parentElement?.parentElement
                .attributes["about"].value === "accordionToolbarContainer"
            ) {
              return;
            }

            const target = e.target as HTMLElement;

            if (target.matches("input, select, textarea")) return;
            if (
              target.closest("input") ||
              target.closest("select") ||
              target.closest("textarea")
            )
              return;
            if (target.closest('[data-slot="root"]')) return;
            // if (target.closest('[role="dialog"]')) return;
            if (target.closest(".MuiDateCalendar-root")) return;
            if (target.closest(".MuiPickersPopper-root")) return;
            if (target.closest('[aria-haspopup="listbox"]')) return;

            if (target.closest('[role="option"]')) return;

            setExpended(!isExpended);
            if (handleOnExpendChange) {
              handleOnExpendChange(!isExpended);
            }
          }}
          sx={{
            boxShadow: "none",
            backgroundColor: "inherit",
            "--ListItem-minHeight": "1.5rem",
            ...accordionSx,
          }}
        >
          <RippleEffect className="ripple-div">
            <AccordionSummary
              className={accordionSummaryClassName}
              slots={{ button: "div" }}
              sx={{
                m: 0,
                px: 0.1,
                backgroundColor: "#ddecef",
                "& .MuiAccordionSummary-content": {
                  margin: "2px 0",
                },
                "& .MuiAccordionSummary-button": {
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                },
                "& .MuiAccordionSummary-button:hover": {
                  cursor: "pointer",
                  // backgroundColor: "#F0F4F8",
                },
                ...headerSx,
              }}
              indicator={
                disabledExpendable === true ? (
                  <React.Fragment></React.Fragment>
                ) : (
                  <ExpandMoreIcon />
                )
              }
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  pl: "12px",
                  pr: "8px",
                  alignItems: "stretch",
                  flexGrow: 1,
                  // backgroundColor: "#ddecef",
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
                        fontSize: ".8rem",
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
                        my: 0.1,
                        fontSize: "0.65rem",
                        color: (theme) =>
                          theme.palette.mode === "dark"
                            ? "rgb(255 255 255 / 66%)"
                            : "rgb(0 0 0 / 66%)",
                      }}
                    >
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
                      </Typography>{" "}
                      {subtitle}
                    </Typography>
                  </Stack>
                </Box>
                {toolbar && (
                  <Box
                    sx={{
                      justifyContent: "center",
                      display: "flex",
                      // pb: subtitle === undefined && toolbar === undefined ? 0 : 0.5,
                      ...toolbarSx,
                    }}
                  >
                    {toolbar}
                  </Box>
                )}
              </Box>
            </AccordionSummary>
          </RippleEffect>
          {showDivider && isExpended ? (
            <Divider></Divider>
          ) : (
            <React.Fragment></React.Fragment>
          )}
          <AccordionDetails
            id="LayoutSet_2_AccordionDetails"
            sx={{ m: 0, p: 0 }}
            slotProps={{
              content: {
                sx: {
                  pl: "12px",
                  pr: "8px",
                  pb: 1,
                  ...contentSx,
                },
              },
            }}
          >
            <Box
              id={"layoutset_box1"}
              className={box1ClassName}
              sx={{
                pt: 1,
                position:
                  isLoading === true || isEmpty === true ? "relative" : "unset",
                height: "cal(100% - 1px)",
                display:
                  isLoading === true || isEmpty === true ? "flex" : "unset",
                width: "100%",
                ...layoutset_box1Sx,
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
                      id={"Box-2"}
                      sx={{
                        minWidth: 64,
                        minHeight: 64,

                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        // position: "absolute",
                        width: "100%",
                        background: "#ffffff",
                        zIndex: 1,
                        alignSelf: "center",
                        top: 0,
                        height: "calc(100% - 45px)",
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
                        <CallToActionOutlinedIcon />
                        <Typography>{emptyMessage}</Typography>
                      </Box>
                    </Box>
                  ) : (
                    <React.Fragment></React.Fragment>
                  )}
                </React.Fragment>
              )}
              <Box
                className={containerClassName}
                sx={{
                  visibility:
                    isLoading === true || isEmpty === true
                      ? "hidden"
                      : undefined,
                  ...containerSx,
                }}
              >
                {children}
              </Box>
            </Box>
          </AccordionDetails>
        </Accordion>
      </AccordionGroup>
    </Sheet>
  );
};

export default React.memo(LayoutSet2);
