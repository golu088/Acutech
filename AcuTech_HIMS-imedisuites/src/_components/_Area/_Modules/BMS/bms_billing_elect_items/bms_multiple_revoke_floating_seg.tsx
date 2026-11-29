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
  multiRevokeService: { isPopper: boolean; removeIndex: number };
  handleRevokeCallback: (refid: IFloadingRefs) => void;
  handleOnRevokeClose: () => void;
  checked: number;
  handleOnMultiRevokeBtn: () => void;
}
const Bms_multiple_revoke_floating_seg = (props: IProps) => {
  const arrowRef = React.useRef(null);
  const {
    refs: revokeRef,
    floatingStyles,
    context,
    middlewareData,
  } = useFloating({
    open: props.multiRevokeService.isPopper,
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
    props.handleRevokeCallback(revokeRef);
  }, [revokeRef, props.handleRevokeCallback]);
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
                    <Alert variant="soft" size="sm" color="neutral">
                      {` Are you sure To Revoke ${props.checked} Selected Items?`}
                    </Alert>
                  </Grid>
                </Grid>
              </CardContent>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                variant="soft"
                color="danger"
                onClick={props.handleOnRevokeClose}
                startDecorator={<CloseIcon fontSize="small" />}
                title={"Close"}
              >
                {"Close"}
              </Button>

              <Button
                variant="solid"
                color="primary"
                startDecorator={<MoveDownIcon fontSize="small" />}
                title={"Revoke"}
                onClick={props.handleOnMultiRevokeBtn}
              >
                Revoke
              </Button>
            </CardActions>
          </Card>
        </div>
      </FloatingPortal>
    </FloatingFocusManager>
  );
};
export default React.memo(Bms_multiple_revoke_floating_seg);
Bms_multiple_revoke_floating_seg.displayName =
  "Bms_multiple_revoke_floating_seg";
