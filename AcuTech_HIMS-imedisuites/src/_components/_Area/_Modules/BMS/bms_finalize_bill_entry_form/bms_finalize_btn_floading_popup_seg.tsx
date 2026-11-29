"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  Alert, Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
  useTheme
} from "@mui/joy";
import TaskIcon from "@mui/icons-material/Task";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CloseIcon from "@mui/icons-material/Close";
import { v4 as uuidv4 } from "uuid";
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
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { useMediaQuery } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import {
  IFinalizeBtnColumnDetails,
  IFloadingRefs,
} from "./Ibms_finalize_bill_sec";
import InputRF from "@acutech_lib/InputRF";
import { InsertUpdateFinalizeBillStatusEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import { ILoadings } from "./bms_finalize_bill_sec";
interface IProps {
  removeFinalizeService: { isPopper: boolean; removeIndex: number };
  handleOnFinalizeClose: () => void;
  tab_finalize_btn?: IFinalizeBtnColumnDetails;
  handleRefCallback: (refid: IFloadingRefs) => void;
  SessionUser: any;
  BillingHeaderId?: number;
  setSectionProperties: React.Dispatch<React.SetStateAction<ILoadings>>
}
interface IFinalizeBtnDetails {
  ddl_finalize_by: string;
  dt_finalize_on: Date | null;
  txt_remarks: string;
}
const Bms_finalize_btn_floading_popup_seg = ({ ...props }: IProps) => {
  const columns = props.tab_finalize_btn;
  const UserData = props.SessionUser;
  // console.log("SessionUser", UserData)

  const arrowRef = React.useRef(null);
  const {
    refs: finalizeFloadingRefs,
    floatingStyles,
    context,
    middlewareData,
  } = useFloating({
    open: props.removeFinalizeService.isPopper,
    //onOpenChange: handleOnOpenChage,
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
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
  const ARROW_WIDTH = 15;
  const ARROW_HEIGHT = 10;
  const arrowX = middlewareData.arrow?.x ?? 0;
  const arrowY = middlewareData.arrow?.y ?? 0;
  const transformX = arrowX + ARROW_WIDTH / 2;
  const transformY = arrowY + ARROW_HEIGHT;
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));
  const initValues: IFinalizeBtnDetails = {
    ddl_finalize_by: "",

    txt_remarks: "",
    dt_finalize_on: new Date(),
  };
  const formMethods = useForm<IFinalizeBtnDetails>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;



  React.useEffect(() => {
    props.handleRefCallback(finalizeFloadingRefs);
  }, [finalizeFloadingRefs, props.handleRefCallback]);

  React.useEffect(() => {
    if (UserData) {
      setValue("ddl_finalize_by", UserData?.full_name ?? "")
    }

  }, [UserData])
  const handleOnSave = async () => {
    const vValues = getValues();
    // console.log("Finalize Values", vValues);

    const res = await InsertUpdateFinalizeBillStatusEP(props?.BillingHeaderId, "FINAL", "", vValues?.txt_remarks ?? '', true, 5, 1, UserData?.user_id ?? 0);

    if (res?.action === "success") {
      toast.success(res?.title);
      props.handleOnFinalizeClose();
      props?.setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
    } else if (res?.action === "error") {
      toast.error(res?.title || "Something went wrong");
    } else {
      toast.info(res?.title || "Action completed");
    }

  }
  return (
    <FormProvider {...formMethods}>
      <FloatingFocusManager context={context} modal={false}>
        <FloatingPortal>
          <div
            ref={finalizeFloadingRefs.setFloating}
            style={{ zIndex: 999, ...floatingStyles, width: "300px" }}

            {...getFloatingProps()}
          >
            <Card
              variant="soft"
              color="primary"
              sx={{ zIndex: 1, display: "flex", justifyContent: "center" }}
            >
              <FloatingArrow
                fill="#c7dff7"
                // color="primary"
                ref={arrowRef}
                context={context}
                width={ARROW_WIDTH}
                height={ARROW_HEIGHT}

              />

              <CardContent orientation="vertical">
                <CardContent>
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <Typography level="title-md">Are You Sure?</Typography>

                      <Alert
                        variant="soft"
                        size="sm"
                        startDecorator={<InfoIcon fontSize="small" />}
                        color="warning"
                      >
                        Once bill is finalized you can not modify bill details.
                      </Alert>
                    </Grid>
                    {columns?.ddl_finalize_by?.column_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order: columns?.ddl_finalize_by?.column_sequence_no,
                        }}
                      >
                        <InputRF
                          name="ddl_finalize_by"
                          title={
                            columns?.ddl_finalize_by?.column_display_name_1 ??
                            ""
                          }
                          label={
                            columns?.ddl_finalize_by?.column_display_name_1
                          }
                          placeholder={
                            columns?.ddl_finalize_by?.column_display_name_1 ??
                            ""
                          }
                          tabIndex={
                            columns?.ddl_finalize_by?.column_sequence_no + 1
                          }
                          disabled={true}
                          isRequired={columns?.ddl_finalize_by?.column_not_null}
                        ></InputRF>
                      </Grid>
                    )}
                    {columns?.dt_finalize_on?.column_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order: columns?.dt_finalize_on?.column_sequence_no,
                        }}
                      >
                        <DateTimePickerRF
                          title={
                            columns?.dt_finalize_on?.column_display_name_1 ?? ""
                          }
                          label={columns?.dt_finalize_on?.column_display_name_1}
                          placeholder={
                            columns?.dt_finalize_on?.column_display_name_1 ?? ""
                          }
                          tabIndex={
                            columns?.dt_finalize_on?.column_sequence_no + 1
                          }
                          isRequired={columns?.dt_finalize_on?.column_not_null}
                          name="dt_finalize_on"
                          formControlSx={{
                            "& .MuiInput-root": {
                              width: "100%",
                            },
                          }}
                        ></DateTimePickerRF>
                      </Grid>
                    )}
                    {columns?.txt_remarks?.column_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order: columns?.txt_remarks?.column_sequence_no,
                        }}
                      >
                        <TextAreaRF
                          name={"txt_remarks"}
                          title={
                            columns?.txt_remarks?.column_display_name_1 ?? ""
                          }
                          label={columns?.txt_remarks?.column_display_name_1}
                          placeholder={
                            columns?.txt_remarks?.column_display_name_1 ?? ""
                          }
                          tabIndex={
                            columns?.txt_remarks?.column_sequence_no + 1
                          }
                          isRequired={columns?.txt_remarks?.column_not_null}
                        ></TextAreaRF>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </CardContent>
              <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
                {columns?.btn_close?.column_visibility && (
                  <Button
                    variant="soft"
                    color="danger"
                    onClick={props.handleOnFinalizeClose}
                    startDecorator={<CloseIcon fontSize="small" />}
                    title={columns?.btn_close?.column_display_name_1 ?? ""}
                  >
                    {columns?.btn_close?.column_display_name_1}
                  </Button>
                )}
                {columns?.btn_finalize?.column_visibility && (
                  <Button
                    variant="solid"
                    color="primary"
                    onClick={() => handleOnSave()}
                    startDecorator={<TaskIcon fontSize="small" />}
                    title={columns?.btn_finalize?.column_display_name_1}
                  >
                    {columns?.btn_finalize?.column_display_name_1}
                  </Button>
                )}
              </CardActions>
            </Card>
          </div>
        </FloatingPortal>
      </FloatingFocusManager>
    </FormProvider>
  );
};
export default React.memo(Bms_finalize_btn_floading_popup_seg);
Bms_finalize_btn_floading_popup_seg.displayName =
  "Bms_finalize_btn_floading_popup_seg";
