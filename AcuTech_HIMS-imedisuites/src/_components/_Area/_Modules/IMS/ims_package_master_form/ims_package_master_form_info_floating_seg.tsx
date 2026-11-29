"use client";
import * as React from "react";
import {
  arrow, autoUpdate, flip, FloatingArrow,
  FloatingFocusManager, FloatingPortal,
  offset, shift, useClick, useDismiss,
  useFloating, useInteractions, useRole,
} from "@floating-ui/react";
import {
  Button, Card, CardContent, Divider,
  Stack, Switch, Typography,
} from "@mui/joy";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { IconButton } from "@mui/joy";

import { FormProvider, useForm } from "react-hook-form";
import SwitchRF from "@acutech_lib/SwitchRF";


interface Iprops {
  packageName: string;
  priceListName: string;
  priceListcode: string;
  creationDate: string;
  lastUpdateDate: string;
  status: string;                               
  onStatusChange?: (newStatus: string) => void; 
}

//Component 
const Ims_package_master_form_info_floating_seg = (props: Iprops) => {

  const [isOpen, setIsOpen] = React.useState(false);
  const arrowRef = React.useRef(null);
  const [isActive, setIsActive] = React.useState(props.status === "Active");
  const formMethods = useForm({
    defaultValues: {
      swt_status: props.status === "Active",  
    }
  });

  React.useEffect(() => {
    formMethods.reset({
      swt_status: props.status === "Active",
    });
  }, [props.status]);
  React.useEffect(() => {
    setIsActive(props.status === "Active");
  }, [props.status]);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [
      offset(10),
      flip(),
      shift(),
      arrow({ element: arrowRef }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const click   = useClick(context);
  const dismiss = useDismiss(context);
  const role    = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click, dismiss, role,
  ]);

  // const handleSubmit = () => {
  //   const newStatus = isActive ? "Active" : "InActive";
  //   props.onStatusChange?.(newStatus);
  //   setIsOpen(false); 
  // };
const handleSubmit = () => {
  const isActive = Boolean(formMethods.getValues("swt_status"));
  props.onStatusChange?.(isActive ? "Active" : "InActive");
  setIsOpen(false);
};

  return (
    <>
      <IconButton
        size="sm"
        variant="plain"
        color="neutral"
        sx={{ minWidth: 18, minHeight: 18, p: 0,color:"white" }}
        ref={refs.setReference}
        {...getReferenceProps()}
      >
        <InfoOutlinedIcon sx={{ fontSize: "13px" }} />
      </IconButton>

      {isOpen && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false}>
            <div
              ref={refs.setFloating}
              style={{ zIndex: 9999, ...floatingStyles, width: "240px" }}
              {...getFloatingProps()}
            >
              <Card variant="soft" color="primary" sx={{ p: 1.5 }}>

                <FloatingArrow
                  ref={arrowRef}
                  context={context}
                  fill="#c7dff7"
                  width={12}
                  height={8}
                />

                <CardContent>
                  <Stack gap={0.8}>

                    <Typography level="body-xs">
                      <b>Package Name:</b> {props.packageName || "N/A"}
                    </Typography>
                    <Typography level="body-xs">
                      <b>Price List Name:</b> {props.priceListName || "N/A"}
                    </Typography>
                    {/* <Typography level="body-xs">
                      <b>Price List Code:</b> {props.priceListcode || "N/A"}
                    </Typography> */}

                    <Divider />

                    <Typography level="body-xs">
                      <b>Created:</b> {props.creationDate || "N/A"}
                    </Typography>
                    <Typography level="body-xs">
                      <b>Last Updated:</b> {props.lastUpdateDate || props.creationDate || "N/A"}
                    </Typography>

                    <Divider />

                    {/* Status — Switch */}
                    {/* <Stack direction="row" alignItems="center"
                      justifyContent="space-between">
                      <Typography level="body-xs"><b>Status:</b></Typography>
                      <Switch
                        size="sm"
                        checked={isActive}
                        onChange={(e) => setIsActive(e.target.checked)}
                        startDecorator={
                          <Typography level="body-xs">Active</Typography>
                        }
                        endDecorator={
                          <Typography level="body-xs">Inactive</Typography>
                        }
                      />
                    </Stack> */}

                  <FormProvider {...formMethods}>
                    <Stack direction="row" alignItems="center"
                      justifyContent="space-between">
                      <Typography level="body-xs"><b>Status:</b></Typography>
                      <SwitchRF
                        name="swt_status"
                        size="sm"
                        startDecorator="Inactive"  
                        endDecorator="Active"       
                      />
                    </Stack>
                  </FormProvider>

                    <Divider/>

                    <Stack direction="row" gap={1}
                      justifyContent="space-between">

                      <Button
                        size="sm"
                        variant="soft"
                        color="danger"
                        onClick={() => setIsOpen(false)}
                        sx={{ flex: 1 }}
                      >
                        Cancel
                      </Button>

                      <Button
                        size="sm"
                        variant="solid"
                        color="primary"
                        onClick={handleSubmit}
                        sx={{ flex: 1 }}
                      >
                        Submit
                      </Button>

                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
};

export default Ims_package_master_form_info_floating_seg;
