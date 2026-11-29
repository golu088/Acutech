import React, { useState, useRef } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
  FloatingPortal,
  FloatingArrow,
  useClick,
  useDismiss,
  useRole,
  useInteractions,
  arrow,
  FloatingFocusManager,
} from "@floating-ui/react";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import {
  Modal,
  ModalDialog,
  Typography,
  Button,
  Stack,
  FormControl,
  FormLabel,
  Select,
  Option,
  Textarea,
  Autocomplete,
  Sheet,
  CardContent,
  CardActions,
  Card,
  Alert,
  DialogTitle,
  ModalClose,
  DialogContent,
  Divider,
} from "@mui/joy";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import {
  CSSDialogTitle,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import Bms_billing_cancellation_content from "./bms_billing_cancellation_content";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface IBillingCancelPopupProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  refreshAfterBillCancel: (isReturnAmountAvailable: boolean) => void;
  billingHeaderId: number;
  hasStockableItem: boolean
}

export default function BmsBillingCancellationPopup({
  open,
  anchorEl,
  onClose,
  refreshAfterBillCancel,
  billingHeaderId,
  hasStockableItem
}: IBillingCancelPopupProps) {
  const [openFloating, setOpenFloating] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context } = useFloating({
    open: open,
    middleware: [
      offset(5),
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

  React.useEffect(() => {
    if (anchorEl) refs.setReference(anchorEl);
  }, [anchorEl, refs]);

  const handleClickCancel = () => setOpenFloating(true);
  const handleCloseAll = () => {
    setOpenFloating(false);
    setOpenModal(false);
    onClose();
  };

  const handleFloatingYes = () => {
    setOpenFloating(false);
    setOpenModal(true);
    onClose();
  };

  return (
    <>
      {open && (
        <FloatingFocusManager context={context} modal={true}>
          <FloatingPortal>
            {openFloating && (
              <div
                ref={refs.setFloating}
                {...getFloatingProps()}
                style={{ zIndex: 1500, ...floatingStyles }}
              >
                <FloatingArrow
                  fill="#c7dff7"
                  ref={arrowRef}
                  context={context}
                  width={ARROW_WIDTH}
                  height={ARROW_HEIGHT}
                  style={{
                    left: context.middlewareData.arrow?.x ?? undefined,
                    top: context.middlewareData.arrow?.y ?? undefined,
                  }}
                />

                <Card
                  variant="soft"
                  color="danger"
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
                        startDecorator={<WarningAmberIcon fontSize="small" />}
                        variant="soft"
                        color="danger"
                      >
                        Are you sure you want to cancel this billing?
                      </Alert>
                      {hasStockableItem && (
                        <Alert
                          size="sm"
                          color="warning"
                          variant="soft"
                          startDecorator={<Inventory2Icon fontSize="small" color="error" />}
                          sx={{ mt: 1 }}
                        >
                          <Typography level="body-sm" fontWeight="bold" color="danger">
                            All stockable billed items will automatically return.
                          </Typography>
                        </Alert>
                      )}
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
                      variant="plain"
                      color="neutral"
                      onClick={handleCloseAll}
                    >
                      No
                    </Button>
                    <Button
                      size="sm"
                      variant="solid"
                      color="danger"
                      onClick={handleFloatingYes}
                    >
                      Yes
                    </Button>
                  </CardActions>
                </Card>
              </div>
            )}
          </FloatingPortal>
        </FloatingFocusManager>
      )}

      <Modal open={openModal} sx={{
        '& .ToolBarContainer': {
          borderRadius: '10px 10px 0 0'
        }
      }}>
        <ModalDialog
          variant="outlined"
          sx={{
            ...mobileModelCSS,
            padding: 1,
            margin: 0,
            overflow: "hidden",
            gap: 0.5,
          }}
          size="lg"
        >
          <LayoutSet1
            title={"Billing Cancellation Details"}
            toolbarSx={{ flex: 1 }}
            sx={{
              borderRadius: "16px",
              margin: 0,
              boxShadow: "none",
              borderColor: "divider",
            }}

            toolbar={
              <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>

                <ModalClose
                  onClick={() => handleCloseAll()}
                  sx={{
                    position: "static",
                    transform: "none",
                    ml: 1,
                  }}
                />

              </Stack>
            }
          >
            <Bms_billing_cancellation_content
              onClickClose={handleCloseAll}
              refreshAfterBillCancel={refreshAfterBillCancel}
              billingHeaderId={billingHeaderId}
            />
          </LayoutSet1>

        </ModalDialog>
      </Modal>

      {open && !openFloating && !openModal && handleClickCancel()}
    </>
  );
}
