"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
  useTheme
} from "@mui/joy";
import CloseIcon from "@mui/icons-material/Close";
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
import { useMediaQuery } from "@mui/material";
import RestorePageIcon from "@mui/icons-material/RestorePage";
import {
  IFloadingRefs,
  IResetBtnColumnDetails,
} from "./Ibms_finalize_bill_sec";
import { InsertUpdateFinalizeBillStatusEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import { ILoadings } from "./bms_finalize_bill_sec";
import { v4 as uuidv4 } from "uuid";
interface IProps {
  removeResetService: { isPopper: boolean; removeIndex: number };
  handleOnResetClose: () => void;
  tab_reset_btn?: IResetBtnColumnDetails;
  handleResetCallback: (refid: IFloadingRefs) => void;
  BillingHeaderId?: number;
  SessionUser: any;
  setSectionProperties: React.Dispatch<React.SetStateAction<ILoadings>>
}
interface IFinalizeBtnDetails {
  ddl_finalize_by: string;
  dt_finalize_on: Date | null;
  txt_remarks: string;
}
const Bms_reset_btn_floading_popup_seg = ({ ...props }: IProps) => {
  const columns = props.tab_reset_btn;
  const UserData = props.SessionUser;
  const arrowRef = React.useRef(null);
  const {
    refs: resetRef,
    floatingStyles,
    context,
    middlewareData,
  } = useFloating({
    open: props.removeResetService.isPopper,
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
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));

  React.useEffect(() => {
    props.handleResetCallback(resetRef);
  }, [resetRef, props.handleResetCallback]);
  const handleOnSave = async () => {
    const vValues = getValues();
    // console.log("Finalize Values", vValues);

    const res = await InsertUpdateFinalizeBillStatusEP(props?.BillingHeaderId, "CANCELLED", "", vValues?.txt_remarks ?? '', true, 5, 1, UserData?.user_id ?? 0);

    if (res?.action === "success") {
      toast.success(res?.title);
      props?.handleOnResetClose();
      props?.setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
    } else if (res?.action === "error") {
      toast.error(res?.title || "Something went wrong");
    } else {
      toast.info(res?.title || "Action completed");
    }
  }

  return (
    <FloatingFocusManager context={context} modal={false}>
      <FloatingPortal>
        <div
          ref={resetRef.setFloating}
          style={{ zIndex: 999, ...floatingStyles }}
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
                <Typography level="title-md">Are you sure to Reset?</Typography>
              </CardContent>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
              {columns?.btn_close?.column_visibility && (
                <Button
                  size="sm"
                  onClick={props.handleOnResetClose}
                  variant="soft"
                  color="danger"
                  startDecorator={<CloseIcon fontSize="small" />}
                  title={columns?.btn_close?.column_display_name_1 ?? ""}
                >
                  {columns?.btn_close?.column_display_name_1}
                </Button>
              )}
              {columns?.btn_reset?.column_visibility && (
                <Button
                  size="sm"
                  variant="solid"
                  color="danger"
                  onClick={() => handleOnSave()}
                  startDecorator={<RestorePageIcon fontSize="small" />}
                  title={columns?.btn_reset?.column_display_name_1 ?? ""}
                >
                  {columns?.btn_reset?.column_display_name_1}
                </Button>
              )}
            </CardActions>
          </Card>
        </div>
      </FloatingPortal>
    </FloatingFocusManager>
  );
};
export default React.memo(Bms_reset_btn_floading_popup_seg);
Bms_reset_btn_floading_popup_seg.displayName =
  "Bms_reset_btn_floading_popup_seg";
