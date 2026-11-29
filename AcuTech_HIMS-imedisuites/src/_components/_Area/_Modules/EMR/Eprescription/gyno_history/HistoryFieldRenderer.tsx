import React from "react";
import { Grid } from "@mui/joy";
import { useWatch, Control } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { IFAQItem } from "../IEprescription";
interface Props {
  item: IFAQItem;
  index: number;
  control: Control<any>;
  historyList: IFAQItem[];
  isFinal:boolean
}

const HistoryFieldRenderer: React.FC<Props> = ({ item, index, control,historyList ,isFinal}) => {

  const fieldName = `chief_compain_history.${index}.result`;

  const abortionFieldIndex = historyList?.findIndex(
    (x) => x.key === "any_miscarriages_abortions"
  );

  const isAbortionTrue = useWatch({
    name: `chief_compain_history.${abortionFieldIndex}.result`,
    control,
  });



if (item.type === "TEXT") {
    if (
    item.key === "miscarriages_abortions_description" &&
    isAbortionTrue !== true
  ) {
    return null;
  }
  
    return (
      <Grid xs={12} sm={4} md={3} key={item.id}>
        <InputRF
          name={fieldName}
          label={item.label}
          autoComplete="off"
          endDecorator={item.enddecorator}
          disabled={isFinal}
        />
      </Grid>
    );
  }


  if (item.type === "NUMERIC") {
    return (
      <Grid xs={12} sm={4} md={2} key={item.id}>
        <InputRF
          name={fieldName}
          label={item.label}
          autoComplete="off"
          type="number"
          slotProps={{
            input: {
              inputMode: "numeric",
              pattern: "[0-9]*",
            },
          }}
          endDecorator={item.enddecorator}
          disabled={isFinal}
        />
      </Grid>
    );
  }

  if (item.type === "CHECKBOX") {
    return (
      <Grid
        xs={12}
        sm={4}
        md={2}
        key={item.id}
        sx={{
          "& .MuiSwitch-root": {
            alignSelf: "flex-start",
          },
        }}
      >
        <FormLabelAT>{item.label}</FormLabelAT>
        <SwitchRF
          name={fieldName}
          startDecorator={item.startdecorator}
          endDecorator={item.enddecorator}
          disabled={isFinal}
        />
      </Grid>
    );
  }

  return null;
};

export default React.memo(HistoryFieldRenderer);
HistoryFieldRenderer.displayName="HistoryFieldRenderer";
