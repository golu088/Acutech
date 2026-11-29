"use client";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Grid, Stack } from "@mui/joy";
import SwitchRF from "@acutech_lib/SwitchRF";
import {
  ITextBoxData,
  IMRI,
} from "./IDms_radiology_test_result_entry_mri_segment";
import InputRF from "@acutech_lib/InputRF";

interface IProps {
  vTexBoxLastResult?: IMRI[];
}

const Dms_radiology_test_result_entry_usg_last_result_textbox_segment = ({
  ref,
  vTexBoxLastResult,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const initValues = {};
  const formMethods = useForm<ITextBoxData>({
    mode: "onBlur",
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const { fields: additionalFieldList, update: updateProgress } = useFieldArray(
    {
      control,
      name: "additionalFieldList",
    },
  );

  React.useEffect(() => {
    if (vTexBoxLastResult) {
      setValue("additionalFieldList", vTexBoxLastResult);
    } else {
      reset();
    }
  }, [vTexBoxLastResult]);

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={{ ...containerSpacing1CSS }}>
        {additionalFieldList?.map((field: IMRI, index) => {
          return (
            <Grid
              container
              key={field?.code}
              xs={12}
              sx={{
                order: field?.seq_num,
              }}
            >
              <Grid
                container
                xs={12}
                direction="row"
                sx={{ display: "flex", justifyContent: "space-between" }}
              >
                <Grid xs={6} sm={8}>
                  <InputRF
                    variant="plain"
                    readOnly
                    name={`additionalFieldList[${index}].label`}
                  ></InputRF>
                </Grid>

                <Grid
                  xs={6}
                  sm={4}
                  direction="row"
                  // sx={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 1 }}
                  sx={{
                    display: "flex",
                    justifyContent: "end",
                    alignItems: "end",
                  }}
                >
                  <FormLabelAT>
                    {field?.status ? "Active" : "Inactive"}
                  </FormLabelAT>
                  {/* <SwitchRF
                                        disabled
                                        size="sm"
                                        name={`additionalFieldList[${index}].switch`}
                                    ></SwitchRF> */}
                </Grid>
              </Grid>
              <Grid xs={12}>
                <CKEditorClientRF
                  disabled
                  name={`additionalFieldList[${index}].value`}
                ></CKEditorClientRF>
              </Grid>
            </Grid>
          );
        })}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(
  Dms_radiology_test_result_entry_usg_last_result_textbox_segment,
);
Dms_radiology_test_result_entry_usg_last_result_textbox_segment.displayName =
  "Dms_radiology_test_result_entry_usg_last_result_textbox_segment";
