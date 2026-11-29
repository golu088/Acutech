"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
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
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
} from "@mui/joy";
import * as React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { IFloadingRefs } from "./IBms_bill_elect_item_sec";
import MoveDownIcon from "@mui/icons-material/MoveDown";
interface IProps {
  singleRevokeService: { isPopper: boolean; removeIndex: number | null };
  handleSingleRevokeCallback: (refid: IFloadingRefs) => void;
  handleOnSingleRevokeClose: () => void;
  handleOnSingleRevokeBtn: () => void
}
const Bms_single_revoke_floating_seg = (props: IProps) => {
  debugger;
  console.log("singleRevokeService---1", "hek", props?.singleRevokeService)
  const arrowRef = React.useRef(null);
  const {
    refs: revokeRef,
    floatingStyles,
    context,
    middlewareData,
  } = useFloating({
    open: props.singleRevokeService.isPopper,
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
  React.useEffect(() => {
    debugger;
    props.handleSingleRevokeCallback(revokeRef);
  }, [revokeRef, props.handleSingleRevokeCallback]);
  return (
    <FloatingFocusManager context={context} modal={false}>
      <FloatingPortal>
        <div
          ref={revokeRef.setFloating}
          style={{ zIndex: 999, ...floatingStyles, width: "300px" }}
          {...getFloatingProps()}
        >
          <Card
            variant="soft"
            color="primary"
            sx={{ zIndex: 999, display: "flex", justifyContent: "center" }}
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
                    <Alert variant="soft" size="sm" color="neutral">
                      Are you sure To Revoke Selected Item?
                    </Alert>
                  </Grid>
                </Grid>
              </CardContent>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                variant="soft"
                color="danger"
                onClick={props.handleOnSingleRevokeClose}
                startDecorator={<CloseIcon fontSize="small" />}
                title={"No"}
              >
                {"No"}
              </Button>

              <Button
                variant="solid"
                color="primary"
                startDecorator={<MoveDownIcon fontSize="small" />}
                title={"Yes"}
                onClick={props.handleOnSingleRevokeBtn}
              >
                Yes
              </Button>
            </CardActions>
          </Card>
        </div>
      </FloatingPortal>
    </FloatingFocusManager>
  );
};
export default React.memo(Bms_single_revoke_floating_seg);
Bms_single_revoke_floating_seg.displayName = "Bms_single_revoke_floating_seg";
