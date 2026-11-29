"use client";
import * as React from "react";
import {
  Button, Card, CardActions, CardContent, Typography,
} from "@mui/joy";
import {
  arrow, autoUpdate, flip, FloatingArrow,
  FloatingFocusManager, FloatingPortal,
  offset, shift, useClick, useDismiss,
  useFloating, useInteractions, useRole,
} from "@floating-ui/react";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";

interface IProps {
  removeok: { isPopper: boolean };
  handleOnNo: () => void;
  handleOnYes: () => void;
  handleOkCallback: (refid: any) => void;
  itemName?: string;
}
 
const Ims_package_master_form_delete_confirm_seg = (props: IProps) => {

  const arrowRef = React.useRef(null);
  const ARROW_WIDTH = 10;
  const ARROW_HEIGHT = 10;

  const { refs, floatingStyles, context } = useFloating({
    open: props.removeok.isPopper,
    onOpenChange: (isOpen) => {
      if (!isOpen) {
        props.handleOnNo();
      }
    },
    
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({ element: arrowRef }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const click   = useClick(context);
  const dismiss = useDismiss(context, {escapeKey: true, outsidePress: true});
  const role    = useRole(context);

  const { getFloatingProps } = useInteractions([click, dismiss, role]);

  React.useEffect(() => {
    props.handleOkCallback(refs);
  }, [refs, props.handleOkCallback]);

  return (
   <>
    {props.removeok.isPopper && (
      <FloatingFocusManager context={context} modal={false}>
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={{ zIndex: 999, ...floatingStyles }}
            {...getFloatingProps()}
          >
            <Card variant="soft" color="primary"
              sx={{ zIndex: 1, display: "flex", justifyContent: "center" }}>
              <FloatingArrow
                fill="#c7dff7"
                ref={arrowRef}
                context={context}
                width={ARROW_WIDTH}
                height={ARROW_HEIGHT}
              />
              <CardContent orientation="vertical">
                <CardContent>
                  <Typography level="title-sm">
                    Are you sure want to Delete "{props?.itemName}"?
                  </Typography>
                </CardContent>
              </CardContent>
              <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                <Button size="sm" variant="soft" color="danger"
                  startDecorator={<CloseIcon fontSize="small" />}
                  onClick={() => props.handleOnNo()}
                >
                  No
                </Button>
                <Button size="sm"
                  startDecorator={<DoneIcon fontSize="small" />}
                  onClick={() => {
                    props.handleOnYes();
                    props.handleOnNo();
                  }}
                >
                  Yes
                </Button>
              </CardActions>
            </Card>
          </div>
        </FloatingPortal>
      </FloatingFocusManager>
    )}
  </>
);
};

export default React.memo(Ims_package_master_form_delete_confirm_seg);
Ims_package_master_form_delete_confirm_seg.displayName =
  "Ims_package_master_form_delete_confirm_seg";
