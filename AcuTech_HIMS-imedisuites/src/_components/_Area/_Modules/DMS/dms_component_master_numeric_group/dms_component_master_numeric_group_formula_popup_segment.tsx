"use client";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { Button, Grid, Modal, ModalDialog, Typography } from "@mui/joy";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { INumericGroupFormTabs } from "./INumeric_Group";
import { INumericGroupList } from "../dms_component_master/Idms_components_master";
import { ITestComponent } from "../dms_component_master/dms_componet_master_group_list_type_segment";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";

interface IProp {
  tabIndex: number;
  editIndex: number | null
  testComponentData: ITestComponent[];
  // rows: INumericGroupList[]
  segmentColValues: INumericGroupFormTabs;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleClickOnOK: () => Promise<void>;
}

interface IDefault {
  txt_display_formula: string;
  txt_display_formula_id: string | number | null | undefined
}

const DefultValue: IDefault = {
  txt_display_formula: "",
  txt_display_formula_id: null
};
const Dms_component_master_numeric_group_formula_popup_segment = (
  {
    ref,
    ...props
  }: IProp & {
    ref: React.RefObject<unknown>;
  }
) => {


  const [display, setDisplay] = React.useState<string>("");
  const [displayId, setDisplayId] = React.useState<string | number | null | undefined>(null);
  const [showName, setShowName] = React.useState<string | number | null | undefined>()
  const componentMasterStore = useComponentMasterSection();
  const getNumericGroupByIndex = React.useMemo(
    () => componentMasterStore.getNumericGroup()[Number(props?.tabIndex)],
    [componentMasterStore.getNumericGroup]
  );
  const vGroup = getNumericGroupByIndex?.numeric_group
  console.log("getNumericGroup,,", componentMasterStore.getNumericGroup());
  console.log("rows//", showName);
  const formMethods = useForm<IDefault>({
    defaultValues: DefultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  console.log("txt_display_formula_id", display, displayId, showName);

  const appendToDisplay = (value?: string, id?: string | number | null | undefined, index?: number) => {
    if (value && value.trim() !== "") {
      console.log("id//", id);
      setDisplay(prevDisplay => prevDisplay ? prevDisplay + " " + value : value);
      setDisplayId(prevDisplayId => {
        if (prevDisplayId == null) {
          return id;
        }
        return `${prevDisplayId}${id}`;
      });
    }
  }
  React.useEffect(() => {
    setValue("txt_display_formula", decodeURIComponent(display));
  }, [display]);
  React.useEffect(() => {
    setValue("txt_display_formula_id", displayId);
  }, [displayId]);
  const Cbutton = [
    {

      name: " AG RATIO",
    },
    {
      name: " ALBUMIN",
    },
    {
      name: " Globulin",
    },
    {
      name: "Serum Protein",
    },
    {
      name: " AG RATIO",
    },
    {
      name: "ALBUMIN",
    },
    {
      name: " AG RATIO ROM di esui",
    },
    {
      name: "ALBUMIN",
    },
  ];

  const Fbutton = [
    { name: "(", id: 1 },
    { name: ")", id: 2 },
    { name: "+", id: 3 },
    { name: "-", id: 3 },
    { name: "*", id: 4 },
    { name: "/", id: 5 },
    { name: "^", id: 6 },
  ];
  const Nbutton = [
    {
      name: ".",
    },
    {
      name: "0",
    },
    {
      name: "1",
    },
    {
      name: "2",
    },
    {
      name: "3",
    },
    {
      name: "4",
    },
    {
      name: "5",
    },
    {
      name: "6",
    },
    {
      name: "7",
    },
    {
      name: "8",
    },
    {
      name: "9",
    },
  ];
  const Abutton = [
    {
      name: "Verify",
    },
    {
      name: "Ok",
    },
    {
      name: "Close",
    },
    {
      name: "Clear Formula",
    },
  ];
  const handlFormul = (value: string) => {
    if (value === "Clear Formula") {
      setShowName("")
      setDisplay("");
    }
    if (value === "Ok") {
      props?.setOpen(false);
    }
    if (value === "Close") {
      props?.setOpen(false);
    }
    reset(DefultValue);
  };
  React.useEffect(() => {
    if (Number(props?.editIndex) >= 0) {
      const vData = vGroup[Number(props?.editIndex)]
      const vFormula = vData?.txt_formula
      if (vFormula) {
        setShowName(vFormula)
        setDisplay(vFormula)
      }
    }
  }, [props?.editIndex])
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let param;
      await handleSubmit((param1: IDefault) => {
        param = {
          txt_display_formula: display,
          txt_display_formula_id: param1.txt_display_formula_id,
        };
      })();
      return param;
    },
  }));
  let column = props?.segmentColValues?.tab_numeric_group?.columns;

  console.log("lkjjdbjs==1", watch("txt_display_formula"));
  return (
    <FormProvider {...formMethods}>
      <Modal open={props?.open} onClose={() => props?.setOpen(false)}>
        <ModalDialog sx={{ height: "350px" }}>
          <Grid
            container
            spacing={1}
            sx={{
              display: "flex",
              overflow: "auto",
              mx: "calc(-1 * var(--ModalDialog-padding))",
              px: "var(--ModalDialog-padding)",
            }}
          >
            {column?.txt_display_formula?.column_visibility && (
              <Grid
                xs={12}
                sx={{
                  textAlign: "center",
                  position: "sticky",
                  top: "0px",
                  zIndex: "10",
                }}
              >
                <TextAreaRF
                  label=""
                  minRows={2}
                  name="txt_display_formula"
                  placeholder={
                    column?.txt_display_formula?.column_place_holder
                      ? column?.txt_display_formula?.column_place_holder
                      : ""
                  }
                ></TextAreaRF>
              </Grid>
            )}

            <Grid xs={12} sx={{ textAlign: "center" }}>
              <Typography fontSize="sm" sx={{ color: "teal" }}>
                Select Component
              </Typography>
            </Grid>
            <Grid
              sx={{ display: "flex", flexWrap: "wrap" }}
              spacing={1}
              gap={1}
              sm={12}
              xs={12}
              md={12}
            >
              {/* {Cbutton?.map((item, index: number) => ( */}
              {vGroup?.map((row, index) => {
                const vData = props?.testComponentData
                const atc_test_component = vData?.find(
                  (x: ITestComponent) => x.test_component_id === Number(row?.atc_test_component)
                );
                const test_component_code = atc_test_component?.test_component_code
                const test_component_id = atc_test_component?.test_component_id
                console.log("atc_test_component", atc_test_component);

                return (
                  <Button
                    key={index}
                    onClick={() => appendToDisplay(test_component_code, `$@${test_component_id}$`, index)}
                    variant="soft"
                    sx={{ flex: "1 1 auto" }}
                  >
                    {test_component_code}
                  </Button>
                )

              }

              )}

              {/* ))} */}
            </Grid>
            <Grid
              sx={{ display: "flex", flexWrap: "wrap" }}
              spacing={1}
              gap={1}
              sm={12}
            >
              {Fbutton?.map((item, index) => (
                <Button
                  key={index}
                  onClick={() => appendToDisplay(encodeURIComponent(item?.name), encodeURIComponent(item?.name), index)}
                  variant="soft"
                  sx={{ flex: "1 1 auto" }}
                >
                  {item?.name}
                </Button>
              ))}
            </Grid>
            <Grid
              sx={{ display: "flex", flexWrap: "wrap" }}
              spacing={1}
              gap={1}
              sm={12}
            >
              {Nbutton?.map((item, index) => (
                <Button
                  key={index}
                  onClick={() => appendToDisplay(encodeURIComponent(item?.name), encodeURIComponent(item?.name), index)}
                  variant="soft"
                  sx={{ flex: "1 1 auto" }}
                >
                  {item?.name}
                </Button>
              ))}
            </Grid>
          </Grid>
          <Grid
            container
            spacing={1}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            {column?.btn_verify?.column_visibility && (
              <Grid>
                <Button
                  onClick={() => handlFormul("Verify")}
                  size="sm"
                  startDecorator={
                    <VerifiedUserIcon fontSize="small"></VerifiedUserIcon>
                  }
                >
                  {column?.btn_verify?.column_display_name_1}
                </Button>
              </Grid>
            )}
            {column?.btn_ok?.column_visibility && (
              <Grid>
                <Button onClick={() => props.handleClickOnOK()} size="sm">
                  {column?.btn_ok?.column_display_name_1}
                </Button>
              </Grid>
            )}
            {column?.btn_close?.column_visibility && (
              <Grid>
                <Button onClick={() => handlFormul("Close")} size="sm">
                  {column?.btn_close?.column_display_name_1}
                </Button>
              </Grid>
            )}
            {column?.btn_clear_formula?.column_visibility && (
              <Grid>
                <Button
                  onClick={() => handlFormul("Clear Formula")}
                  size="sm"
                >
                  {column?.btn_clear_formula?.column_display_name_1}
                </Button>
              </Grid>
            )}
          </Grid>
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(
  Dms_component_master_numeric_group_formula_popup_segment
);
Dms_component_master_numeric_group_formula_popup_segment.displayName =
  "Dms_component_master_numeric_group_formula_popup_segment";
