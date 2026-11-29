"use client";
import * as React from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
  useTheme,
} from "@mui/joy";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { useMediaQuery } from "@mui/material";
interface IProps {
  removeService: { isPopper: boolean; removeIndex: number, referenceElement: HTMLElement | null };
  handleonRemove: () => void;
  handleOnNobtnGrid: () => void;
  handleOnDeleteCallback: (refid: any) => void;
}
interface IFinalizeBtnDetails {
  ddl_finalize_by: string;
  dt_finalize_on: Date | null;
  txt_remarks: string;
}
const Bms_ag_grid_delete_confirmation_seg = ({ ...props }: IProps) => {
  const arrowRef = React.useRef(null);
  const { refs: deleteRef, floatingStyles, context, middlewareData } = useFloating({
    open: props.removeService.isPopper,
    //onOpenChange: handleOnOpenChage,
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),

    ],
    // strategy: "fixed",
    whileElementsMounted: autoUpdate,

    // elements: {
    //   reference: props.removeService.referenceElement,
    // },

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

    props?.handleOnDeleteCallback(deleteRef);

  }, [deleteRef, props?.handleOnDeleteCallback]);
  
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  return (
    <React.Fragment>
      <FloatingFocusManager context={context} modal={false}>
        <div
          ref={deleteRef.setFloating}
          style={{ zIndex: 1500, ...floatingStyles, width: "300px", backgroundColor: 'red' }}
          {...getFloatingProps()}
        // sx={{
        //   zIndex: 1000,
        //   display: "flex",
        //   justifyContent: "center",
        //   position: "absolute",
        //   top: "10px",
        //   left: "48%",
        //   alignItems: "center",
        // }}
        // {...getFloatingProps()}
        >
          <Card
            variant="soft"
            color="primary"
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
                <Typography level="title-md">
                  {"Are you sure to delete this Row?"}
                </Typography>
              </CardContent>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                size="sm"
                onClick={props.handleOnNobtnGrid}
                variant="soft"
                color="danger"
                startDecorator={<CloseIcon fontSize="small" />}
              >
                No
              </Button>
              <Button
                size="sm"
                onClick={props.handleonRemove}
                startDecorator={<DoneIcon fontSize="small" />}
              >
                Yes
              </Button>
            </CardActions>
          </Card>
        </div>
      </FloatingFocusManager>
    </React.Fragment>
  );
};
export default React.memo(Bms_ag_grid_delete_confirmation_seg);
Bms_ag_grid_delete_confirmation_seg.displayName =
  "Bms_ag_grid_delete_confirmation_seg";
