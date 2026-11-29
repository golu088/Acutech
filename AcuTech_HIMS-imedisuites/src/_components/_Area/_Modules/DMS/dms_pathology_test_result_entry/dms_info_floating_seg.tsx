"use client";
import { CSSListTextStyleTitle1 } from "@acutech_appearance/customStyle";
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
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  Sheet,
  Stack,
  Table,
  Typography,
} from "@mui/joy";
import * as React from "react";
import CloseIcon from "@mui/icons-material/Close";
import {
  IFloadingRefs,
  InavListData,
} from "./Idms_pathology_test_result_entry_sec";
import Loader1 from "../../../../_Layouts/Loader1";
import Loader2 from "../../../../_Layouts/Loader2";
interface IProps {
  clickInfo: { isPopper: boolean; removeIndex: number };
  handleClickInfoCallback: (refid: IFloadingRefs) => void;
  handlOnInfoClose: () => void;
  NavData: {
    billing_number: string;
    billing_class: string;
    patient_name: string;
    patient_id: number;
    billing_header_id: number;
    ssn: string;
    billing_date: string;
    save_status: string;
    valuecolor: string;
    approve_status: string;
    billing_items: [
      {
        item_name: string;
        status: string;
        billing_line_id: number;
      }
    ];
    reference_number: string | null;
    gender: string;
    age: string;
    patient_test_result_id: number | null;
    tested_by: number | null;
    tested_by_2: number | null;
    tested_by_3: number | null;
  }[];
  navigatorList: {
    status_value: string;
    item_name: string;
    status_code: string;
    billing_line_id: number;
  }[];
  clickInfoData: string;
  billing_number: string;
  isLoading: boolean;
}
const Dms_info_floating_seg = (props: IProps) => {
  const arrowRef = React.useRef(null);
  const {
    refs: infoRef,
    floatingStyles,
    context,
    middlewareData,
  } = useFloating({
    open: props.clickInfo.isPopper,
    onOpenChange: props.handlOnInfoClose,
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
    props.handleClickInfoCallback(infoRef);
  }, [infoRef, props.handleClickInfoCallback]);
  const Data = props.navigatorList;
  console.log("Data---1", Data);
  const aData = React.useMemo(() => {
    return props?.NavData?.find(
      (x) => x?.billing_number === props?.billing_number
    );
  }, [props?.billing_number, props?.NavData]);
  const result = React.useMemo(() => {
    const fData = aData?.billing_items?.map((itemA) => {
      const match = props?.navigatorList?.find(
        (itemB) => itemB?.billing_line_id === itemA?.billing_line_id
      );

      return { ...itemA, ...match };
    });
    return fData;
  }, [props?.navigatorList, aData]);
  console.log("result--", result);
  return (
    <FloatingFocusManager context={context} modal={false}>
      <FloatingPortal>
        <div
          ref={infoRef.setFloating}
          style={{ zIndex: 1300, ...floatingStyles, width: "300px" }}
          {...getFloatingProps()}
        >
          <Card
            variant="soft"
            color="primary"
            sx={{
              zIndex: 1,
              display: "flex",
              justifyContent: "center",
              padding: 0,
            }}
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
            <CardContent orientation="vertical" sx={{ bgcolor: "white" }}>
              <CardContent>
                <Sheet sx={{ overflowX: "auto", maxHeight: "275px" }}>
                  <Table
                    stickyHeader
                    stripe={"odd"}
                    size="sm"
                    borderAxis="both"
                    className="list_table"
                    sx={{
                      borderCollapse: "collapse",
                      borderRadius: "100px",
                      "& th": {
                        backgroundColor: "var(--Main-Header-Background)",
                        color: "white",
                        minHeight: 0,
                        height: "0.4rem",
                        fontSize: "11px",
                        padding: "3px",
                      },
                      "& td": {
                        height: "unset !important",
                      },
                    }}
                  >
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          style={{
                            width: 50,
                          }}
                        >
                          Sl No.
                        </th>
                        <th scope="col" style={{ minWidth: "80px" }}>
                          Test Name
                        </th>
                        <th scope="col" style={{ minWidth: "80px" }}>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result?.map((item, index) => (
                        <tr key={item?.billing_line_id}>
                          <td data-label={"Sl No."} scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography sx={CSSListTextStyleTitle1}>
                                  {index + 1}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                          <td data-label={"Test Name"} scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography sx={CSSListTextStyleTitle1}>
                                  {item.item_name}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>

                          <td data-label={"Status"} scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography sx={CSSListTextStyleTitle1}>
                                  {item?.status_value
                                    ? item?.status_value
                                    : item?.status}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Sheet>
              </CardContent>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                variant="soft"
                color="danger"
                onClick={props.handlOnInfoClose}
                startDecorator={<CloseIcon fontSize="small" />}
                title={"No"}
              >
                {"Close"}
              </Button>
            </CardActions>
          </Card>
        </div>
      </FloatingPortal>
    </FloatingFocusManager>
  );
};
export default React.memo(Dms_info_floating_seg);
Dms_info_floating_seg.displayName = "Dms_info_floating_seg";
