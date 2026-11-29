import * as React from "react";
import { Grid, Stack } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IAdditionalFieldCom, Iplayground } from "./INumeric_text";
import InputRF from "@acutech_lib/InputRF";

interface IProps {
  vertical: Iplayground;
  index: number;
}

const Dms_component_numeric_vertical_playground =
  ({ vertical, index }: IProps) => {
    return (
      <Grid container sx={{ ...containerSpacing2CSS }}>
        {vertical?.additionalFieldList?.map(
          (item: IAdditionalFieldCom, vindex: number) => {
            if (item?.code === "SL" && item?.swtich_value === true) {
              return (
                <Grid xs={12} order={item?.seq_num} key={item?.field_number}>
                  <FormLabelAT>{item?.label}</FormLabelAT>
                  <InputRF
                    type="number"
                    name={`filter_data.${index}.additionalFieldList.${vindex}.value`}
                    label={null}
                    disabled
                  ></InputRF>
                </Grid>
              );
            } else if (item?.code === "Status" && item?.swtich_value === true) {
              return (
                <Grid xs={12} order={item?.seq_num} key={item?.field_number}>
                  <Stack
                    direction="row"
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <FormLabelAT>{item?.label}</FormLabelAT>
                    <FormLabelAT>
                      {item?.value ? "Active" : "Inactive"}
                    </FormLabelAT>
                  </Stack>
                </Grid>
              );
            } else if (item?.swtich_value === true) {
              return (
                <Grid xs={12} order={item?.seq_num} key={item?.field_number}>
                  <FormLabelAT>{item?.label}</FormLabelAT>
                  <CKEditorClientRF
                    name={`filter_data.${index}.additionalFieldList.${vindex}.value`}
                    disabled
                  ></CKEditorClientRF>
                </Grid>
              );
            }
          }
        )}
      </Grid>
    );
  }
  ;

export default React.memo(Dms_component_numeric_vertical_playground);
Dms_component_numeric_vertical_playground.displayName =
  "Dms_component_numeric_vertical_playground";
