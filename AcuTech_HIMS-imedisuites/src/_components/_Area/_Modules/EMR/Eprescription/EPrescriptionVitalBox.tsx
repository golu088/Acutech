//@ts-nocheck
//@ts-ignore
import { Grid, IconButton, InputAdornment, MenuItem, Select, TextField, Tooltip, Typography } from "@mui/material";
import { CreateOutlined } from "@mui/icons-material";
import clsx from "clsx";
import { format as dateFnsformat, parseISO as dateFnsParseISO } from "date-fns";
import dynamic from "next/dynamic";
import React, { Fragment, memo, useEffect, useState } from "react";
import { enumHttpData } from "../../../myUtils/appConstants";
import { GetUomEP } from "../../../WebEndPoints/SYM/Repository/WEP_sym_uom";
import { MobileDateTimePicker } from "@mui/lab";
// import { enumHttpData } from "../myUtils/appConstants";
// import { GetUOM_EP } from "../WebEndPoints/Repository/WEB_sym_uom";
// const MobileDateTimePicker = dynamic(() => import("@mui/x-date-pickers/MobileDateTimePicker"));/
function EPrescriptionVitalBox({ vitalData, handleVitalChange, handleSetVitalData, isFinal, isEdit }) {
  const [vitalDataTimePicker, setVitalDataTimePicker] = useState<{
    isVisible: boolean;
  }>({ isVisible: false });
  const [heightUOMList, setHeightUOMList] = useState<[]>([]);
  const [weightUOMList, setWeightUOMList] = useState<[]>([]);
  const [tempUOMList, setTempUOMList] = useState<[]>([]);
  console.log("vitalData", vitalData);
  useEffect(() => {
    const init = async () => {
      Promise.all([getUOMWeight(), getUOMHeight(), getUOMTemperature()]).then(function ([
        uomWeight,
        uomHeight,
        uomTemp,
      ]) {
        handleSetVitalData({
          weight_uom: uomWeight[0].uom_id,
          height_uom: uomHeight[0].uom_id,
          temperature_unit: uomTemp[0].uom_id,
        });
      });
    };
    let timerOut = setTimeout(() => {
      init();
    }, 1);
    return () => {
      clearTimeout(timerOut);
    };
  }, []);

  React.useEffect(() => {
    let vbWeight = vitalData.weight;
    let vbHeight = vitalData.height;

    if (
      (vbWeight / ((vbHeight / 2.54) * 0.025 * 2)).toFixed(2) !== "NaN" &&
      (vbWeight / ((vbHeight / 2.54) * 0.025 * 2)).toFixed(2) !== "Infinity" &&
      vbWeight > 0 &&
      vbHeight > 0
    ) {
      let vBMI = (vbWeight / ((vbHeight / 2.54) * 0.025 * 2)).toFixed(2);
      handleVitalChange("BMI", vBMI);
    } else {
      handleVitalChange("BMI", "");
    }
  }, [vitalData.weight, vitalData.height]);

  const getUOMHeight = async () => {
    let UOM_Height = await GetUomEP("HIG");
    if (UOM_Height.status === enumHttpData.OK) {
      setHeightUOMList(UOM_Height.body as []);
      return UOM_Height.body;
    } else {
      setHeightUOMList([]);
      return [];
    }
  };
  const getUOMWeight = async () => {
    let UOM_Weight = await GetUomEP("WIG");
    if (UOM_Weight.status === enumHttpData.OK) {
      setWeightUOMList(UOM_Weight.body as []);
      return UOM_Weight.body;
    } else {
      setWeightUOMList([]);
      return [];
    }
  };
  const getUOMTemperature = async () => {
    let UOM_Temperature = await GetUomEP("TEM");
    if (UOM_Temperature.status === enumHttpData.OK) {
      setTempUOMList(UOM_Temperature.body as []);
      return UOM_Temperature.body;
    } else {
      setTempUOMList([]);
      return [];
    }
  };

  const handleVitalDateTimePicker = (isVisible: boolean) => {
    setVitalDataTimePicker({ isVisible });
  };
  return (
    <fieldset style={{ border: 0, outline: 0 }} className="fieldset-1">
      <legend className="legend-1">
        <span className="align-items-center d-inline-flex">
          {"Vital "}

          <div className="align-items-center d-inline-flex">
            <Typography variant="subtitle2" className="fontSize-08 mx-1" color="primary">
              [{dateFnsformat(vitalData.vital_date, " do MMM yyyy hh:mm a")} ]
            </Typography>
            {/* !isFinal && isEdit */}
            <Tooltip title={`${isFinal ? "Vital" : "Edit vital"}  date`} arrow>
              {!isFinal && isEdit ? (
                <IconButton
                  onClick={() => {
                    handleVitalDateTimePicker(true);
                  }}
                  size="small"
                  color="primary"
                  className="pa3pxI"
                >
                  <CreateOutlined className="fontSize-1d1"></CreateOutlined>
                </IconButton>
              ) : (
                <React.Fragment></React.Fragment>
              )}
            </Tooltip>
          </div>
        </span>
      </legend>
      <Grid container spacing={1} className="flex-sm-nowrap">
        <Grid item className="w-100">
          <TextField
            disabled={isFinal || isEdit == false}
            label="Weight"
            id="vital_weight"
            fullWidth
            variant="outlined"
            margin="dense"
            size="small"
            type="number"
            value={vitalData.weight}
            onChange={(e) => {
              handleVitalChange("Weight", e.target.value);
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Select
                    disabled={isFinal || isEdit == false}
                    classes={{ icon: clsx({ ["d-none"]: isFinal || isEdit == false }) }}
                    disableUnderline
                    value={vitalData.weight_uom}
                    sx={{ border: 0, outline: 0 }}
                    onChange={(e) => {
                      handleVitalChange("WeightUOM", "", e);
                    }}
                    autoWidth
                  >
                    {weightUOMList.map((item: any, index) => (
                      <MenuItem key={item.uom_id} value={item.uom_id}>
                        {item.uom_code}
                      </MenuItem>
                    ))}
                  </Select>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item className="w-100">
          <TextField
            disabled={isFinal || isEdit == false}
            fullWidth
            label="Height"
            id="vital_height"
            variant="outlined"
            margin="dense"
            size="small"
            type="number"
            value={vitalData.height}
            onChange={(e) => {
              handleVitalChange("height", e.target.value);
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Select
                    disabled={isFinal || isEdit == false}
                    classes={{ icon: clsx({ ["d-none"]: isFinal || isEdit == false }) }}
                    disableUnderline
                    value={vitalData.height_uom}
                    onChange={(e) => {
                      handleVitalChange("HeightUOM", "", e);
                    }}
                    autoWidth
                  >
                    {heightUOMList.map((item: any, index) => (
                      <MenuItem key={item.uom_id} value={item.uom_id}>
                        {item.uom_code}
                      </MenuItem>
                    ))}
                  </Select>
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item className="w-100">
          <TextField
            disabled
            fullWidth
            label="BMI"
            placeholder="BMI"
            variant="outlined"
            margin="dense"
            onChange={() => { }}
            value={vitalData.bmi ? vitalData.bmi : ""}
            size={"small"}
          ></TextField>
        </Grid>

        <Grid item className="w-100">
          <TextField
            disabled={isFinal || isEdit == false}
            fullWidth
            label="BP (syst./dias.)"
            id="vital_bp"
            placeholder="BP"
            variant="outlined"
            margin="dense"
            size={"small"}
            value={vitalData.bp}
            onChange={(e) => {
              handleVitalChange("bp", e.target.value);
            }}
            InputProps={{
              endAdornment: (
                <Fragment>
                  {vitalData.bp !== null && vitalData.bp !== "" ? (
                    <InputAdornment position="end">mm Hg</InputAdornment>
                  ) : undefined}
                </Fragment>
              ),
            }}
          />
        </Grid>

        <Grid item className="w-100">
          <TextField
            disabled={isFinal || isEdit == false}
            fullWidth
            label="Pulse"
            id="vital_pulse"
            variant="outlined"
            margin="dense"
            size="small"
            value={vitalData.pulse}
            onChange={(e) => {
              handleVitalChange("Pulse", e.target.value);
            }}
            InputProps={{
              endAdornment: <InputAdornment position="end">bpm</InputAdornment>,
            }}
          />
        </Grid>

        <Grid item className="w-100">
          <TextField
            sx={{ border: 0, outline: 0 }}
            disabled={isFinal || isEdit == false}
            fullWidth
            label="Respiratory Rate"
            id="vital_rr"
            variant="outlined"
            margin="dense"
            placeholder="RR"
            type="number"
            size="small"
            value={vitalData.respiratory_rate}
            onChange={(e) => {
              handleVitalChange("respiratory_rate", e.target.value);
            }}
            InputProps={{
              endAdornment: (
                <Fragment>
                  {vitalData.respiratory_rate !== null && vitalData.respiratory_rate !== "" ? (
                    <InputAdornment position="end">bpm</InputAdornment>
                  ) : undefined}
                </Fragment>
              ),
            }}
          />
        </Grid>

        <Grid item className="w-100">
          <TextField
            disabled={isFinal || isEdit == false}
            fullWidth
            placeholder="Temp."
            title="Temperature"
            label="Temp."
            id="vital_temp"
            variant="outlined"
            margin="dense"
            size="small"
            type="number"
            value={vitalData.temperature}
            onChange={(e) => {
              handleVitalChange("temperature", e.target.value);
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Select
                    disabled={isFinal || isEdit == false}
                    classes={{ icon: clsx({ ["d-none"]: isFinal || isEdit == false }) }}
                    disableUnderline
                    value={vitalData.temperature_unit}
                    onChange={(e) => {
                      handleVitalChange("TempUOM", "", e);
                    }}
                    autoWidth
                  >
                    {tempUOMList.map((item: any, index) => (
                      <MenuItem key={item.uom_id} value={item.uom_id}>
                        {item.uom_code}
                      </MenuItem>
                    ))}
                  </Select>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
      </Grid>
      {vitalDataTimePicker.isVisible ? (
        <MobileDateTimePicker
          open={true}
          disableFuture={true}
          ampm={true}
          showTodayButton={true}
          allowKeyboardControl={true}
          label={"Vital Date & Time"}
          value={vitalData.vital_date}
          onChange={(newValue) => {
            handleVitalChange("Vital_date", newValue);
          }}
          onClose={() => {
            handleVitalDateTimePicker(false);
          }}
          onAccept={() => {
            handleVitalDateTimePicker(false);
          }}
          renderInput={(params) => <Typography>{params.value}</Typography>}
        />
      ) : (
        <React.Fragment></React.Fragment>
      )}
    </fieldset>
  );
}

export default memo(EPrescriptionVitalBox);
