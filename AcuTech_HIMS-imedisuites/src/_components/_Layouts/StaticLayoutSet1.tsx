/*
 * @Author: Pradum Kumar
 * @Date: 2025-02-11 12:57:47
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2025-02-11 13:12:13
 */
"use client";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import * as React from "react";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import PushPinIcon from "@mui/icons-material/PushPin";
import PushPinOutlinedIcon from "@mui/icons-material/PushPinOutlined";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import { FormProvider, useForm } from "react-hook-form";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import InsightsIcon from "@mui/icons-material/Insights";
import LabelIcon from "@mui/icons-material/Label";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import TableRowsIcon from "@mui/icons-material/TableRows";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { format } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";

export type IStaticCardType1 =
  | "LIGHT_GREEN"
  | "LIGHT_RED"
  | "LIGHT_YEALLOW"
  | "LIGHT_BULE"
  | "LIGHT_GREY"
  | "TEAL";

export type ISaveFlag = "ONLY_ALL_SAVE" | "PIN" | "HIDE";

export interface IStatic1OnHandleProps {
  internalControlId?: string;
  flag?: ISaveFlag;
  isPin?: boolean;
  isHide?: boolean;
}

export interface IStatic1ColorProps {
  color: string;
  linearGradientColor1: string;
  linearGradientColor2: string;
  titleColor?: string;
}

export type StaticCardViewType = "STATICALLY" | "GRAPHICAL" | "TABULAR";

interface IDefaultValue {
  tgl_btn_view_type_code: StaticCardViewType;
}

export interface IStaticCardProps {
  card_type?: IStaticCardType1;
  card_header_title?: string;
  children: React.ReactNode;
  containerSx?: SxProps;
  cardSx?: SxProps;
  onHandleColorChange?: (color: IStatic1ColorProps) => void;
  topToolBarVisible?: boolean;
  isToggleVisible?: boolean;
  topToolBarSx?: SxProps;
  onHandleSaveButton?: ({
    internalControlId,
    flag,
    isHide,
    isPin,
  }: IStatic1OnHandleProps) => void;
  isPinned?: boolean;
  isFullScreenButtonVisible?: boolean;
  onChangeViewType?: (viewType: StaticCardViewType) => void;
  onClickFullScreen?: () => void;
  viewFullScreenTooltip?: string;
  defaultViewType?: StaticCardViewType;
  toggle?: {
    is_statically_visible?: boolean;
    is_tabular_visible?: boolean;
    is_graphical_visible?: boolean;
  };
  isHideButtonVisible?: boolean;
  isPinButtonVisible?: boolean;
}

const defaultValue: IDefaultValue = {
  tgl_btn_view_type_code: "STATICALLY",
};
const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const StaticLayoutSet1 = React.memo(
  ({
    card_type,
    card_header_title,
    children,
    cardSx,
    containerSx,
    onHandleColorChange,
    topToolBarVisible = true,
    topToolBarSx,
    onHandleSaveButton,
    isPinned,
    isFullScreenButtonVisible = false,
    isToggleVisible = false,
    onChangeViewType,
    onClickFullScreen,
    viewFullScreenTooltip = "View",
    defaultViewType = "STATICALLY",
    toggle = {
      is_statically_visible: true,
      is_tabular_visible: false,
      is_graphical_visible: true,
    },
    isHideButtonVisible = true,
    isPinButtonVisible = true,
  }: IStaticCardProps) => {
    const formMethods = useForm<IDefaultValue>({
      mode: "onBlur",
      defaultValues: defaultValue,
    });
    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      control,
      register,
      formState: { isValid: fromIsValid },
    } = formMethods;

    React.useEffect(() => {
      if (defaultViewType) {
        setValue("tgl_btn_view_type_code", defaultViewType);
      }
    }, [defaultViewType]);

    const viewTypeWatch = watch("tgl_btn_view_type_code");

    const [colorProp, setColorProp] = React.useState<IStatic1ColorProps>();

    React.useEffect(() => {
      if (card_type) {
        if (card_type === "LIGHT_GREEN") {
          setColorProp({
            color: "#00a76f",
            linearGradientColor1: "rgba(200, 250, 214, 0.48)",
            linearGradientColor2: "rgba(91, 228, 155, 0.48)",
            titleColor: "#004B50",
          });
        } else if (card_type === "LIGHT_BULE") {
          setColorProp({
            color: "#8e33ff",
            linearGradientColor1: "rgba(239, 214, 255, 0.48)",
            linearGradientColor2: "rgba(198, 132, 255, 0.48)",
            titleColor: "#27097A",
          });
        } else if (card_type === "LIGHT_YEALLOW") {
          setColorProp({
            color: "#ffab00",
            linearGradientColor1: "rgba(255, 245, 204, 0.48)",
            linearGradientColor2: "rgba(255, 214, 102, 0.48)",
            titleColor: "#7A4100",
          });
        } else if (card_type === "LIGHT_RED") {
          setColorProp({
            color: "#ff5630",
            linearGradientColor1: "rgba(255, 233, 213, 0.48)",
            linearGradientColor2: "rgba(255, 172, 130, 0.48)",
            titleColor: "#9f1020",
          });
        } else if (card_type === "LIGHT_GREY") {
          setColorProp({
            color: "white",
            linearGradientColor1: "rgba(252, 240, 229, 0.48)",
            linearGradientColor2: "rgba(105, 100, 97, 0.48)",
            titleColor: "grey",
          });
        } else if (card_type === "TEAL") {
          setColorProp({
            color: "#00b3b3", // Teal main color
            linearGradientColor1: "rgba(0, 128, 128, 0.48)", // Teal gradient
            linearGradientColor2: "rgba(63, 211, 211, 0.48)", // Darker Teal gradient
            titleColor: "#004C4C", // Darkest Teal for titles
          });
        } else if (card_type === "LIGHT_SKY") {
          setColorProp({
            color: "#00BFFF", // Deep Sky Blue main color
            linearGradientColor1: "rgba(122, 209, 238, 0.48)", // Light Aqua gradient
            linearGradientColor2: "rgba(90, 111, 130, 0.36)", // Coral gradient
            titleColor: "#003366", // Dark Navy for titles
          });
        } else if (card_type === "LIGHT_PINK") {
          setColorProp({
            color: "#E53935", // Bold red, eye-catching
            linearGradientColor1: "rgba(245, 79, 76, 0.4)", // Softer red gradient
            linearGradientColor2: "rgba(244, 67, 54, 0.3)", // Light red for smooth blend
            titleColor: "#B71C1C", // Darker red for good contrast
          });
        } else {
          setColorProp({
            color: "white",
            linearGradientColor1: "white",
            linearGradientColor2: "white",
            titleColor: "red",
          });
        }
      }
    }, [card_type]);

    React.useEffect(() => {
      if (colorProp) {
        onHandleColorChange && onHandleColorChange(colorProp);
      }
    }, [colorProp]);

    React.useEffect(() => {
      onChangeViewType && onChangeViewType(viewTypeWatch);
    }, [viewTypeWatch]);

    const [segmentProperty, setSegmentProperties] = React.useState({
      isHidePopUpVisible: false,
      removeIndex: 0,
    });

    const arrowRef = React.useRef(null);

    const { refs, floatingStyles, context, middlewareData } = useFloating({
      open: segmentProperty?.isHidePopUpVisible,
      middleware: [
        offset(5),
        flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
        shift(),
        arrow({
          element: arrowRef,
        }),
      ],
      whileElementsMounted: autoUpdate,
    });

    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
      org_popover_click,
      org_popover_dismiss,
      org_popover_role,
    ]);

    return (
      <Box
        sx={{
          position: "relative",
          height: "100%",
          width: "100%",
          ...containerSx,
          "& > *": {
            userSelect: "none",
          },
        }}
      >
        <Card
          variant="outlined"
          sx={{
            zIndex: 0,
            boxShadow: "none",
            position: "relative",
            color: colorProp?.color,
            backgroundColor: "white",
            backgroundImage: `linear-gradient(135deg, ${colorProp?.linearGradientColor1}, ${colorProp?.linearGradientColor2})`,
            transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)",
            overflow: "hidden",
            borderRadius: "16px",
            height: "100%",
            width: "100%",
            padding: "0px 5px 5px 5px",
            ...cardSx,
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              "& .dashboard-title": {
                color: colorProp?.titleColor,
                textAlign: "center",
              },
              "& .dashboard-icon": {
                fill: colorProp?.titleColor,
              },
              gap: 0.4,
              paddingTop: "3px",
            }}
          >
            {topToolBarVisible === true && (
              <React.Fragment>
                <Stack
                  sx={{
                    flexDirection: "row",
                    paddingLeft: "3px",
                    alignItems: "end",
                    "& .MuiIconButton-root": {
                      minHeight: "unset",
                      height: "19px",
                      "& .MuiSvgIcon-root": {
                        fontSize: "15px",
                        color: colorProp?.titleColor,
                      },
                    },
                  }}
                >
                  {isToggleVisible === true && (
                    <Box sx={{ flexGrow: 1 }}>
                      <FormProvider {...formMethods}>
                        <Stack
                          sx={{
                            flexGrow: 1,
                            paddingTop: "4px",
                          }}
                        >
                          <ToggleButtonGroupRF
                            className="draggableCancel"
                            name={"tgl_btn_view_type_code"}
                            color="primary"
                            variant="soft"
                            completelyHideLabel ={true}
                          >
                            {toggle?.is_tabular_visible === true && (
                              <Tooltip title={"Tabular View"}>
                                <IconButton size="sm" value="TABULAR">
                                  <TableRowsIcon></TableRowsIcon>
                                </IconButton>
                              </Tooltip>
                            )}

                            {toggle?.is_statically_visible === true && (
                              <Tooltip title={"Statically"}>
                                <IconButton
                                  size="sm"
                                  value="STATICALLY"
                                  onClick={() => {}}
                                >
                                  <LabelIcon></LabelIcon>
                                </IconButton>
                              </Tooltip>
                            )}

                            {toggle?.is_graphical_visible === true && (
                              <Tooltip title={"Chart"}>
                                <IconButton
                                  size="sm"
                                  value="GRAPHICAL"
                                  onClick={() => {}}
                                >
                                  <InsightsIcon></InsightsIcon>
                                </IconButton>
                              </Tooltip>
                            )}
                          </ToggleButtonGroupRF>
                        </Stack>
                      </FormProvider>
                    </Box>
                  )}

                  <FormLabelAT
                    title={card_header_title}
                    sx={{
                      color: colorProp?.titleColor,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center", // Added this
                      fontWeight: "bold",
                      fontSize: "13px",
                      textAlign: "center",
                      width: "100%", // To ensure full width for centering
                    }}
                  >
                    {card_header_title}
                  </FormLabelAT>

                  <Stack
                    className="TopToolBarCss"
                    sx={{
                      alignItems: "flex-end",
                      flexGrow: 1,
                      justifyContent: "end",
                      ...topToolBarSx,
                    }}
                  >
                    <Stack
                      className="draggableCancel"
                      sx={{
                        flexDirection: "row",
                      }}
                    >
                      {/* <Tooltip title={"View"}>
              <IconButton size="sm">
                <VisibilityIcon fontSize="small"></VisibilityIcon>
              </IconButton>
            </Tooltip> */}

                      {isHideButtonVisible === true && (
                        <React.Fragment>
                          <Tooltip title={"Hide Card"}>
                            <IconButton
                              size="sm"
                              ref={
                                segmentProperty.removeIndex === 0
                                  ? refs.setReference
                                  : null
                              }
                              onClick={() => {
                                setSegmentProperties((prev) => ({
                                  ...prev,
                                  isHidePopUpVisible: true,
                                  removeIndex: 0,
                                }));
                              }}
                            >
                              <VisibilityOffIcon></VisibilityOffIcon>
                            </IconButton>
                          </Tooltip>
                        </React.Fragment>
                      )}

                      {isPinButtonVisible === true && (
                        <React.Fragment>
                          {isPinned === true ? (
                            <Tooltip title={"Unpin Card"}>
                              <IconButton
                                size="sm"
                                onClick={() => {
                                  onHandleSaveButton &&
                                    onHandleSaveButton({
                                      flag: "PIN",
                                      isPin: false,
                                    });
                                }}
                              >
                                <PushPinIcon></PushPinIcon>
                              </IconButton>
                            </Tooltip>
                          ) : (
                            <Tooltip title={"Pin Card"}>
                              <IconButton
                                size="sm"
                                onClick={() => {
                                  onHandleSaveButton &&
                                    onHandleSaveButton({
                                      flag: "PIN",
                                      isPin: true,
                                    });
                                }}
                              >
                                <PushPinOutlinedIcon></PushPinOutlinedIcon>
                              </IconButton>
                            </Tooltip>
                          )}
                        </React.Fragment>
                      )}

                      {isFullScreenButtonVisible === true && (
                        <Tooltip title={viewFullScreenTooltip}>
                          <IconButton size="sm" onClick={onClickFullScreen}>
                            <FullscreenIcon
                              sx={{
                                fontSize: "17px !important",
                              }}
                            ></FullscreenIcon>
                          </IconButton>
                        </Tooltip>
                      )}
                    </Stack>
                  </Stack>
                </Stack>

                <Divider
                  sx={{
                    backgroundColor: colorProp?.titleColor,
                    opacity: 0.1,
                  }}
                ></Divider>
              </React.Fragment>
            )}

            <Box
              sx={{
                height: "100%",
              }}
            >
              {children}
            </Box>
          </CardContent>
        </Card>

        <span
          style={{
            position: "absolute",
            display: viewTypeWatch === "GRAPHICAL" ? "none" : "inline",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: colorProp?.color,
            mask:
              "url('/images/card_mask_img.svg') center center / contain no-repeat",

            WebkitMaskImage:
              "url('/images/card_mask_img.svg') center center / contain no-repeat",
            opacity: 0.24,
            pointerEvents: "none",
          }}
        ></span>

        <Stack>
          {segmentProperty?.isHidePopUpVisible === true && (
            <FloatingFocusManager context={context} modal={false}>
              <FloatingPortal key={segmentProperty.removeIndex}>
                <div
                  className="draggableCancel"
                  style={{ zIndex: 999, ...floatingStyles }}
                  ref={refs.setFloating}
                  {...getFloatingProps()}
                >
                  <Card
                    variant="soft"
                    color="primary"
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <FloatingArrow
                      fill="#c7dff7"
                      ref={arrowRef}
                      context={context}
                      width={ARROW_WIDTH}
                      height={ARROW_HEIGHT}
                    />
                    <CardContent orientation="vertical">
                      <CardContent>
                        <Alert
                          size="sm"
                          startDecorator={<WarningAmberIcon fontSize="small" />}
                        >
                          Are you sure you want to hide this card?
                        </Alert>
                      </CardContent>
                    </CardContent>

                    <CardActions
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <Button
                        size="sm"
                        color="danger"
                        variant="soft"
                        onClick={() => {
                          setSegmentProperties((prev) => ({
                            ...prev,
                            isHidePopUpVisible: false,
                            removeIndex: 0,
                          }));
                        }}
                        startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                      >
                        No
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          onHandleSaveButton &&
                            onHandleSaveButton({
                              flag: "HIDE",
                              isHide: false,
                            });
                        }}
                        startDecorator={<DoneIcon sx={{ ...iconSize_15px }} />}
                      >
                        Yes
                      </Button>
                    </CardActions>
                  </Card>
                </div>
              </FloatingPortal>
            </FloatingFocusManager>
          )}
        </Stack>
      </Box>
    );
  }
);
export default StaticLayoutSet1;
StaticLayoutSet1.displayName = "StaticLayoutSet1";
