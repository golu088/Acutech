import React from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  arrow,
  autoUpdate,
  useDismiss,
  useClick,
  useRole,
  useInteractions,
  FloatingPortal,
  FloatingFocusManager,
  FloatingArrow,
} from "@floating-ui/react";
import { Button, Card, CardContent, CardActions, Alert } from "@mui/joy";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import { ITempAttendanceList } from "./ems_emp_prov_montly_popup_content_sgm";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { iconSize_15px } from "@acutech_appearance/iconSize";

const ARROW_WIDTH = 10;
const ARROW_HEIGHT = 5;

interface CustomStatusButtonProps {
  item: ITempAttendanceList;
  status: IStatusValues; 
  onActionClick: (
    item: ITempAttendanceList,
    status: IStatusValues,
    flag: "REMOVE" | "ADD",
    buttonIndex:number
  ) => void;
  buttonData: IStatusValues;
  index: number;
  isPopover:boolean;
  popoverIndex:number
}

const CustomStatusButton: React.FC<CustomStatusButtonProps> = React.memo(
  ({ item, status, onActionClick, buttonData, index,isPopover  = false,popoverIndex }) => {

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

        // React.useEffect(() => {
        //   if (buttonData?.code === "CHECK_IN" && index === popoverIndex) {
        //     setSegmentProperties((prev) => ({
        //       ...prev,
        //       isDeletePopoverVisible: isPopover,
        //       removeIndex:  isPopover === true?popoverIndex:0,
        //     }));

        //   }
        // }, [isPopover]);

    return (
      <React.Fragment>
        <Button
          ref={(segmentProperty.removeIndex === index && buttonData?.code === "CHECK_IN" && index === popoverIndex) ? refs.setReference : null}
          title={buttonData.description}
          sx={{
            backgroundColor: buttonData.color_name,
            color: buttonData.valuecolor,
            padding: "7px",
            minHeight: "unset",
            height: "20px",
          }}
          onClick={() => {
            onActionClick(item, buttonData, "ADD",index);
          }}
        >
          {buttonData.description}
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
                                 // onActionClick(item, selectedStatus, "REMOVE");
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
    );
  }
);

export default React.memo(CustomStatusButton);
CustomStatusButton.displayName="CustomStatusButton";
