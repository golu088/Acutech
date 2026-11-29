"use client";
import * as React from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Sheet,
  Stack,
  Table,
  Typography,
  useTheme,
} from "@mui/joy";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import RestorePageIcon from "@mui/icons-material/RestorePage";
import "@acutech_appearance/responsive_table_mini.css";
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
import { ReferenceType } from "@floating-ui/react";
import {
  CSSListTextStyleTitle1,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}
interface IProps {
  opdRagularPopoverService: { isPopper: boolean; removeIndex: number };
  handleOnClickOpdRagularBtnClose: () => void;
  handleOpdRagularPopOverCallback: (refid: IFloadingRefs) => void;
}
interface IFinalizeBtnDetails {
  ddl_finalize_by: string;
  dt_finalize_on: Date | null;
  txt_remarks: string;
}
const Ems_provider_clinical_opd_ragular_popover_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: props.opdRagularPopoverService.isPopper,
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
  const ARROW_WIDTH = 15;
  const ARROW_HEIGHT = 10;
  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);
  React.useEffect(() => {
    props.handleOpdRagularPopOverCallback(refs);
  }, [refs, props.handleOpdRagularPopOverCallback]);
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  const tableData = [
    { cash: "200", corporate: "235", insurance: "124", sponor: "321" },
    { cash: "122", corporate: "211", insurance: "321", sponor: "123" },
  ];

  return (
    <FloatingFocusManager context={context} modal={false}>
      <FloatingPortal>
        <div
          ref={refs.setFloating}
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
              <Typography level="title-lg">Default Opd Ragular fee</Typography>

              <CardContent>
                <Box className="box" display={"grid"}>
                  <Sheet sx={{ overflow: "auto" }}>
                    <Table
                      stickyHeader
                      className="list_table"
                      size="sm"
                      aria-label="striped table"
                      stripe={"odd"}
                      borderAxis="xBetween"
                      sx={{ width: "auto", ...CSSTableHeader1 }}
                    >
                      <thead>
                        <tr>
                          <ColumnTH1 scope="col" style={{ width: "50px" }}>
                            Sl No.
                          </ColumnTH1>
                          <ColumnTH1 scope="col" style={{ width: "80px" }}>
                            Cash
                          </ColumnTH1>
                          <ColumnTH1 scope="col" style={{ width: "80px" }}>
                            Corporate
                          </ColumnTH1>
                          <ColumnTH1 scope="col" style={{ width: "80px" }}>
                            Insurance
                          </ColumnTH1>
                          <ColumnTH1 scope="col" style={{ width: "80px" }}>
                            Sponor
                          </ColumnTH1>
                        </tr>
                      </thead>
                      <tbody>
                        {tableData?.map((item, index) => (
                          <tr key={index}>
                            <ColumnAT1 data-label={"Sl No."}>
                              {index + 1}
                            </ColumnAT1>
                            <ColumnAT1 data-label={"Cash"}>
                              {item.cash}
                            </ColumnAT1>
                            <ColumnAT1 data-label={"Corporate"}>
                              {item.corporate}
                            </ColumnAT1>
                            <ColumnAT1 data-label={"Insurance"}>
                              {item.insurance}
                            </ColumnAT1>
                            <ColumnAT1 data-label={"Sponor"}>
                              {item.sponor}
                            </ColumnAT1>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Sheet>
                </Box>
              </CardContent>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                size="sm"
                onClick={props.handleOnClickOpdRagularBtnClose}
                variant="soft"
                color="danger"
                startDecorator={<CloseIcon fontSize="small" />}
                title={"Close"}
              >
                Close
              </Button>
              {/* <Button
                size="sm"
                variant="solid"
                color="danger"
                startDecorator={<RestorePageIcon fontSize="small" />}
                title={"Reset"}
              >
              Reset
              </Button> */}
            </CardActions>
          </Card>
        </div>
      </FloatingPortal>
    </FloatingFocusManager>
  );
};
export default React.memo(Ems_provider_clinical_opd_ragular_popover_seg);
Ems_provider_clinical_opd_ragular_popover_seg.displayName =
  "Ems_provider_clinical_opd_ragular_popover_seg";
