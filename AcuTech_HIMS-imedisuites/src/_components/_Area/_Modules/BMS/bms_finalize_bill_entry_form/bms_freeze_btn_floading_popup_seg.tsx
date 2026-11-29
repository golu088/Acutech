"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Grid,
  Typography,
  useTheme
} from "@mui/joy";
import MarkChatReadIcon from "@mui/icons-material/MarkChatRead";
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
import {
  IFloadingRefs,
  IFreezeBtnColumnDetails,
} from "./Ibms_finalize_bill_sec";
import InputRF from "@acutech_lib/InputRF";
import { InsertUpdateFinalizeBillStatusEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import { ILoadings } from "./bms_finalize_bill_sec";
interface IProps {
  tab_freeze_btn?: IFreezeBtnColumnDetails;
  removeFeezeService: { isPopper: boolean; removeIndex: number };
  handleOnFreezeClose: () => void;
  handlefreezeCallback: (refid: IFloadingRefs) => void;
  SessionUser: any;
  BillingHeaderId?: number;
  setSectionProperties: React.Dispatch<React.SetStateAction<ILoadings>>
}interface IFinalizeBtnDetails {
  ddl_freeze_by: string;
  dt_freeze_on: Date | null;
  txt_remarks: string;
}
const Bms_freeze_btn_floading_popup_seg = ({ ...props }: IProps) => {
  const columns = props.tab_freeze_btn;
  const UserData = props.SessionUser;
  const arrowRef = React.useRef(null);
  const {
    refs: freezeRef,
    floatingStyles,
    context,
    middlewareData,
  } = useFloating({
    open: props.removeFeezeService.isPopper,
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

  const initValues: IFinalizeBtnDetails = {
    ddl_freeze_by: "",

    txt_remarks: "",
    dt_freeze_on: new Date(),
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
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));

  React.useEffect(() => {
    props.handlefreezeCallback(freezeRef);
  }, [freezeRef, props.handlefreezeCallback]);
  React.useEffect(() => {
    if (UserData) {
      setValue("ddl_freeze_by", UserData?.full_name ?? "")
    }

  }, [UserData])
  const handleOnSave = async () => {
    const vValues = getValues();
    // console.log("Finalize Values", vValues);

    const res = await InsertUpdateFinalizeBillStatusEP(props?.BillingHeaderId, "FREEZE", "", vValues?.txt_remarks ?? '', true, 5, 1, UserData?.user_id ?? 0);

    if (res?.action === "success") {
      toast.success(res?.title);
      props?.handleOnFreezeClose();
      props?.setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
    } else if (res?.action === "error") {
      toast.error(res?.title || "Something went wrong");
    } else {
      toast.info(res?.title || "Action completed");
    }

  }

  return (
    <FormProvider {...formMethods}>
      {/* {props.removeFinalizeService.isPopper && ( */}
      <FloatingFocusManager context={context} modal={false}>
        <FloatingPortal>
          <div
            ref={freezeRef.setFloating}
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
                style={
                  {
                    //position: 'absolute',
                    //top: '50%',
                    //  left: '50%',
                    //transform: 'translate(-50%, -50%)',
                  }
                }
              />
              <CardContent orientation="vertical">
                <CardContent>
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <Typography level="title-md">Are You Sure?</Typography>
                      <Chip
                        // endDecorator={<ChipDelete />}

                        color="danger"
                        size="md"
                      >
                        This action can not be undo.
                      </Chip>
                      {/* <Typography level="body-sm" color="danger"></Typography> */}
                    </Grid>
                    {columns?.ddl_freeze_by?.column_visibility && (
                      <Grid xs={12}>
                        <InputRF
                          name="ddl_freeze_by"
                          disabled={true}
                          title={
                            columns?.ddl_freeze_by?.column_display_name_1 ?? ""
                          }
                          label={columns?.ddl_freeze_by?.column_display_name_1}
                          placeholder={
                            columns?.ddl_freeze_by?.column_display_name_1 ?? ""
                          }
                          tabIndex={
                            columns?.ddl_freeze_by?.column_sequence_no + 1
                          }
                          isRequired={columns?.ddl_freeze_by?.column_not_null}
                        ></InputRF>
                      </Grid>
                    )}
                    {columns?.dt_freeze_on?.column_visibility && (
                      <Grid xs={12}>
                        <DateTimePickerRF
                          title={
                            columns?.dt_freeze_on?.column_display_name_1 ?? ""
                          }
                          label={columns?.dt_freeze_on?.column_display_name_1}
                          placeholder={
                            columns?.dt_freeze_on?.column_display_name_1 ?? ""
                          }
                          tabIndex={
                            columns?.dt_freeze_on?.column_sequence_no + 1
                          }
                          isRequired={columns?.dt_freeze_on?.column_not_null}
                          name="dt_freeze_on"
                          formControlSx={{
                            "& .MuiInput-root": {
                              width: "100%",
                            },
                          }}
                        ></DateTimePickerRF>
                      </Grid>
                    )}
                    {columns?.txt_remarks?.column_visibility && (
                      <Grid xs={12}>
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
                    onClick={props.handleOnFreezeClose}
                    startDecorator={<CloseIcon fontSize="small" />}
                    title={columns?.btn_close?.column_display_name_1 ?? ""}
                  >
                    {columns?.btn_close?.column_display_name_1}
                  </Button>
                )}
                {columns?.btn_freeze?.column_visibility && (
                  <Button
                    variant="solid"
                    color="primary"
                    startDecorator={<MarkChatReadIcon fontSize="small" />}
                    title={columns?.btn_freeze?.column_display_name_1 ?? ""}
                    onClick={() => handleOnSave()}
                  >
                    {columns?.btn_freeze?.column_display_name_1}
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
export default React.memo(Bms_freeze_btn_floading_popup_seg);
Bms_freeze_btn_floading_popup_seg.displayName =
  "Bms_freeze_btn_floading_popup_seg";
