import * as React from "react";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { GlobalDateTimeFormat, GlobalDateTimeFormatWithSec } from "@acutech_utils/appConstants";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import CloseIcon from "@mui/icons-material/Close";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DoneIcon from "@mui/icons-material/Done";
import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Typography,
} from "@mui/joy";
import { format } from "date-fns";

import {
  useFormContext,
  useWatch,
} from "react-hook-form";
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
import CustomStatusButton from "./CustomStatusButton";
import _ from "lodash";
import { ITempAttendanceList } from "./ems_emp_prov_montly_popup_content_sgm";
import DeleteIcon from '@mui/icons-material/Delete';


const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;


interface AttendanceRowProps {
  item: ITempAttendanceList;
  index: number;
  buttonList: IStatusValues[];
  onActionClick: (
    item: ITempAttendanceList,
    status: IStatusValues,
    flag: "REMOVE" | "ADD",
    buttonIndex: number
  ) => void;
  isPopover: boolean;
  popoverIndex: number;
  onHandleDelete:(index:number)=>void
}

const Ems_emp_prov_attendace_temp_row_sgm = ({
  item,
  index,
  buttonList,
  onActionClick,
  isPopover,
  popoverIndex,
  onHandleDelete
}:AttendanceRowProps) => {
  const { control } = useFormContext();
  const rowWatch = useWatch({
    control,
    name: `TempAttendanceList[${index}]`,
    defaultValue: false,
  }) as ITempAttendanceList;

  const selectedStatus = rowWatch?.status as IStatusValues;

  const [segmentProperty, setSegmentProperties] = React.useState({
    isDeletePopoverVisible: false,
    removeIndex: 0,
  });

  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: segmentProperty?.isDeletePopoverVisible,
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
    <tr
      style={{
        backgroundColor:
          item?.added_flag === "CUSTUM" ? "#00800040" : undefined,
      }}
    >
      <td style={{ textAlign: "center" }}>{index + 1}</td>
      <td>{format(new Date(item.date as string), GlobalDateTimeFormatWithSec())}</td>
      <td>
        <Stack spacing={1}>
          <Stack direction="row" spacing={1}>
            <React.Fragment>
              {Number(rowWatch?.status?.id) > 0 ? (
                <React.Fragment>
                  <Button
                    ref={
                      segmentProperty.removeIndex === index
                        ? refs.setReference
                        : null
                    }
                    title={selectedStatus?.description}
                    sx={{
                      backgroundColor: selectedStatus?.color_name,
                      color: selectedStatus?.valuecolor,
                      padding: "7px",
                      minHeight: "unset",
                      height: "20px",
                      ":hover": {
                        backgroundColor: selectedStatus?.color_name,
                      },
                      paddingLeft: "1px",
                    }}
                    onClick={() => {
                      setSegmentProperties((prev) => ({
                        ...prev,
                        isDeletePopoverVisible: true,
                        removeIndex: index,
                      }));
                    }}
                    startDecorator={
                      <Chip
                        sx={{
                          padding: "9px",
                          minHeight: "unset",
                          height: "10px",
                        }}
                      >
                        <Typography title="Duty Assigned Number">
                          {rowWatch?.dutyAssignedNumber ?? ""}
                        </Typography>
                      </Chip>
                    }
                    endDecorator={
                      <CloseIcon
                        fontSize="small"
                        sx={{ color: "white" }}
                      ></CloseIcon>
                    }
                  >
                    {selectedStatus?.code === "CHECK_IN"
                      ? "Checked In"
                      : selectedStatus?.code === "CHECK_OUT"
                      ? "Checked Out"
                      : selectedStatus?.description}
                  </Button>

                  {segmentProperty?.isDeletePopoverVisible === true && (
                    <FloatingFocusManager context={context} modal={false}>
                      <FloatingPortal>
                        <div
                          style={{ zIndex: 9999, ...floatingStyles }}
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
                                  color="danger"
                                  startDecorator={
                                    <WarningAmberIcon fontSize="small" />
                                  }
                                >
                                  Are you sure to Clear?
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
                                    isDeletePopoverVisible: false,
                                    removeIndex: 0,
                                  }));
                                }}
                                startDecorator={
                                  <CloseIcon sx={{ ...iconSize_15px }} />
                                }
                              >
                                No
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => {
                                  onActionClick(
                                    item,
                                    selectedStatus,
                                    "REMOVE",
                                    0
                                  );
                                }}
                                startDecorator={
                                  <DoneIcon sx={{ ...iconSize_15px }} />
                                }
                              >
                                Yes
                              </Button>
                            </CardActions>
                          </Card>
                        </div>
                      </FloatingPortal>
                    </FloatingFocusManager>
                  )}
                </React.Fragment>
              ) : (
                <React.Fragment>
                  {buttonList?.map((x, iii) => (
                    <CustomStatusButton
                      key={x.id}
                      item={item}
                      status={selectedStatus}
                      buttonData={x}
                      index={iii}
                      onActionClick={onActionClick}
                      isPopover={isPopover}
                      popoverIndex={popoverIndex}
                    />
                  ))}

                  {item?.added_flag === "CUSTUM" && !rowWatch?.status && (
                    <IconButton
                      size="sm"
                      sx={{ minHeight: "unset" }}
                      variant="outlined"
                      title="Delete"
                      onClick={() => {
                      onHandleDelete(index);
                      }}
                    >
                      <DeleteIcon fontSize="small" color="error" />
                    </IconButton>
                  )}
                </React.Fragment>
              )}
            </React.Fragment>
          </Stack>

          <TextAreaRF
            name={`TempAttendanceList[${index}].notes`}
            label=""
            placeholder="Notes"
            minRows={1}
            sx={{
                  minHeight:'27px !important',
              '& .MuiTextarea-root':{
                minHeight:'28px !important'
              },
              '& .MuiTextarea-textarea':{
                height:'16px'
              }
            }}
          />
        </Stack>
      </td>
    </tr>
  );
};
export default React.memo(Ems_emp_prov_attendace_temp_row_sgm);
Ems_emp_prov_attendace_temp_row_sgm.displayName = "Ems_emp_prov_attendace_temp_row_sgm";
