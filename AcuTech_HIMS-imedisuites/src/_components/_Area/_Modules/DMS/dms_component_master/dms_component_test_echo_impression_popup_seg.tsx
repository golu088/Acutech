"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid } from "@mui/joy";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormProvider, useForm } from "react-hook-form";
import { IEchoImpressionFormDetails } from "./IDms_test_type_echo";
interface IImpressionPopUp {
  ck_impression: string;
}
const defaultValue: IImpressionPopUp = {
  ck_impression: "",
};
interface IProps {
  columns?: IEchoImpressionFormDetails;
}
const Dms_component_test_echo_impression_popup_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IImpressionPopUp>({
    defaultValues: defaultValue,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    setFocus,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const columns = props.columns;

  return (
    <FormProvider {...formMethods}>
      {columns?.chk_impression?.column_visibility && (
        <Grid xs={12}>
          <CKEditorClientRF
            label={columns?.chk_impression?.column_display_name_1}
            name="ck_impression"
            title={columns?.chk_impression?.column_tool_tip ?? ""}
            placeholder={columns?.chk_impression?.column_place_holder ?? ""}
            items={[
              "fontFamily",
              "|",
              "fontSize",
              "|",
              "bold",
              "|",
              "italic",
              "|",
              "removeFormat",
            ]}
          ></CKEditorClientRF>
        </Grid>
      )}
    </FormProvider>
  );
};
export default React.memo(Dms_component_test_echo_impression_popup_seg);
Dms_component_test_echo_impression_popup_seg.displayName =
  "Dms_component_test_echo_impression_popup_seg";
