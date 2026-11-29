import * as React from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
  useClick,
  useDismiss,
  useRole,
  useInteractions,
  arrow,
  FloatingPortal,
  FloatingFocusManager,
  FloatingArrow,
} from "@floating-ui/react";
import { Button, Typography, Stack, Card, Alert } from "@mui/joy";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { format } from "date-fns";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { vsCheckDate } from "@acutech_utils/validationSchema";
import TextAreaRF from "@acutech_lib/TextAreaRF";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface IDefaultValue {
  dt_service_end_on?: Date | string | null;
  txt_service_remarks?:string|null
}

const defaultValue: IDefaultValue = {
  dt_service_end_on: new Date(),
  txt_service_remarks:null
};

interface IBmsBillingStopServiceFloatingProps {
  children: React.ReactNode;
  onConfirm: (selectedDate: Date,service_remarks?:string) => void;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  defaultDate?: string;
  item_name?: string;
  isDateVisible?: boolean;
  action: "START" | "STOP";
  isServiceLoading:boolean;
}

const Bms_billing_service_floating = ({
  children,
  onConfirm,
  message,
  confirmLabel,
  cancelLabel = "Cancel",
  defaultDate,
  item_name,
  isDateVisible = false,
  action,
  isServiceLoading
}: IBmsBillingStopServiceFloatingProps) => {
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    handleSubmit,
    formState: { errors },
    setValue
  } = formMethods;

  const [open, setOpen] = React.useState(false);
  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open,
    onOpenChange: setOpen,
    middleware: [
      offset(6),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({ element: arrowRef }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "dialog" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);

  // Dynamic UI values based on action
  const isStop = action === "STOP";
  const alertColor = isStop ? "warning" : "success";
  const alertIcon = isStop ? (
    <WarningAmberIcon fontSize="small" />
  ) : (
    <CheckCircleIcon fontSize="small" />
  );
  const defaultConfirmLabel = isStop ? "Stop" : "Start";

    React.useEffect(()=>{
      setValue("dt_service_end_on",new Date());
    },[])
  

  return (
    <>
      <span ref={refs.setReference} {...getReferenceProps()}>
        {children}
      </span>

      {open && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false}>
            <div
              ref={refs.setFloating}
              {...getFloatingProps()}
              style={{
                zIndex: 2000,
                ...floatingStyles,
              }}
            >
              <FloatingArrow
                ref={arrowRef}
                context={context}
                width={ARROW_WIDTH}
                height={ARROW_HEIGHT}
                fill={isStop ? "#fff7e6" : "#e8fff3"}
                style={{
                  position: "absolute",
                  left: middlewareData.arrow?.x ?? "",
                  top: middlewareData.arrow?.y ?? "",
                }}
              />
              <FormProvider {...formMethods}>
                <Card
                  variant="soft"
                  color={alertColor}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    p: 1.4,
                    minWidth: 260,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                  }}
                >
                  <Alert
                    size="sm"
                    startDecorator={alertIcon}
                    variant="soft"
                    color={alertColor}
                    sx={{ mb: 1 }}
                  >
                    <Typography level="body-sm">
                      {message ??
                        (isStop
                          ? `Do you want to stop this service [${
                              item_name ?? ""
                            }] ?`
                          : `Do you want to start this service [${
                              item_name ?? ""
                            }] ?`)}
                    </Typography>
                  </Alert>

                  {isDateVisible && (
                    <DateTimePickerRF
                      name="dt_service_end_on"
                      label={
                        isStop
                          ? "Stop Date & Time"
                          : "Start Date & Time"
                      }
                      rules={{ ...vsCheckDate(isStop ? "Stop Date" : "Start Date") }}
                      isRequired={true}
                      formControlSx={{
                        "& .MuiInput-root": {
                          width: "100%",
                        },
                      }}
                    />
                  )}

                  <TextAreaRF name="txt_service_remarks"label="Remarks"/>

                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="flex-end"
                    mt={1.2}
                  >
                    <Button
                      size="sm"
                      variant="plain"
                      color="neutral"
                      onClick={() => setOpen(false)}
                    >
                      {cancelLabel}
                    </Button>

                    <Button
                      size="sm"
                      variant="solid"
                      loading={isServiceLoading ?? false}
                      color={alertColor}
                      onClick={async () => {
                        await handleSubmit(
                          (param: IDefaultValue) => {
                            setOpen(false);
                            onConfirm(
                              (param?.dt_service_end_on ?? new Date()) as Date,
                              param?.txt_service_remarks ?? ""
                            );
                          },
                          (param: FieldErrors<IDefaultValue>) => {
                            const firstKey = Object.keys(param)[0] as keyof FieldErrors<IDefaultValue>;
                            toast.error(param[firstKey]?.message);
                          }
                        )();
                      }}
                    >
                      {confirmLabel ?? defaultConfirmLabel}
                    </Button>
                  </Stack>
                </Card>
              </FormProvider>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
};

export default Bms_billing_service_floating;
