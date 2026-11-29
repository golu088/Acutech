import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import {
  Chip,
  Grid,
  List,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Sheet,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";

const Ems_appointment_setup_seg = () => {
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={4}>
        <List>
          <ListItemButton
            onClick={() => {}}
            // sx={{
            //   backgroundColor: isSelected ? "#DDE7EE" : "transparent",
            // }}
          >
            <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
              <Typography level="title-sm">{1}</Typography>
            </ListItemDecorator>
            <ListItemContent>
              <Typography level="title-sm">Morning</Typography>
              <Typography
                level="body-sm"
                noWrap
                sx={{
                  display: "flex",
                  columnGap: "25px",
                  alignItems: "flex-end",
                }}
              >
                <Typography
                  level="body-sm"
                  sx={{
                    display: "flex",

                    alignItems: "flex-end",
                  }}
                >
                  <Chip color="primary">Mon</Chip>
                  <Chip color="success">Tues</Chip>
                  <Chip color="warning">Wed</Chip>
                </Typography>
              </Typography>
            </ListItemContent>
          </ListItemButton>
          <ListItemButton
            onClick={() => {}}
            // sx={{
            //   backgroundColor: isSelected ? "#DDE7EE" : "transparent",
            // }}
          >
            <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
              <Typography level="title-sm">{2}</Typography>
            </ListItemDecorator>
            <ListItemContent>
              <Typography level="title-sm">Morning</Typography>
              <Typography
                level="body-sm"
                noWrap
                sx={{
                  display: "flex",
                  columnGap: "25px",
                  alignItems: "flex-end",
                }}
              >
                <Typography
                  level="body-sm"
                  sx={{
                    display: "flex",

                    alignItems: "flex-end",
                  }}
                >
                  <Chip color="primary">Mon</Chip>
                  <Chip color="success">Tues</Chip>
                  <Chip color="warning">Wed</Chip>
                </Typography>
              </Typography>
            </ListItemContent>
          </ListItemButton>
          <ListItemButton
            onClick={() => {}}
            // sx={{
            //   backgroundColor: isSelected ? "#DDE7EE" : "transparent",
            // }}
          >
            <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
              <Typography level="title-sm">{3}</Typography>
            </ListItemDecorator>
            <ListItemContent>
              <Typography level="title-sm">Morning</Typography>
              <Typography
                level="body-sm"
                noWrap
                sx={{
                  display: "flex",
                  columnGap: "25px",
                  alignItems: "flex-end",
                }}
              >
                <Typography
                  level="body-sm"
                  sx={{
                    display: "flex",

                    alignItems: "flex-end",
                  }}
                >
                  <Chip color="primary">Mon</Chip>
                  <Chip color="success">Tues</Chip>
                  <Chip color="warning">Wed</Chip>
                </Typography>
              </Typography>
            </ListItemContent>
          </ListItemButton>
          <ListItemButton
            onClick={() => {}}
            // sx={{
            //   backgroundColor: isSelected ? "#DDE7EE" : "transparent",
            // }}
          >
            <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
              <Typography level="title-sm">{4}</Typography>
            </ListItemDecorator>
            <ListItemContent>
              <Typography level="title-sm">Morning</Typography>
              <Typography
                level="body-sm"
                noWrap
                sx={{
                  display: "flex",
                  columnGap: "25px",
                  alignItems: "flex-end",
                }}
              >
                <Typography
                  level="body-sm"
                  sx={{
                    display: "flex",

                    alignItems: "flex-end",
                  }}
                >
                  <Chip color="primary">Mon</Chip>
                  <Chip color="success">Tues</Chip>
                  <Chip color="warning">Wed</Chip>
                </Typography>
              </Typography>
            </ListItemContent>
          </ListItemButton>
        </List>
      </Grid>
      <Grid xs={8}></Grid>

      <Grid xs={12} container sx={containerSpacing2CSS}>
        <Grid xs={3}>
          <SelectRF name="ddl_slot_name" label="Slot Name"></SelectRF>
        </Grid>
        <Grid xs={3}>
          <DatePickerRF
            name="dt_slot_active_from"
            label="Slot Active From"
          ></DatePickerRF>
        </Grid>
        <Grid xs={3}>
          <DatePickerRF
            name="dt_slot_active_to"
            label="Slot Active To"
          ></DatePickerRF>
        </Grid>
        <Grid xs={3}>
          <TimePickerRF
            name="dt_slot_time_from"
            label="Slot Time From"
          ></TimePickerRF>
        </Grid>
        <Grid xs={3}>
          <TimePickerRF
            name="dt_slot_time_from"
            label="Slot Time From"
          ></TimePickerRF>
        </Grid>
        <Grid xs={3}>
          <SelectRF name="ddl_req_service_type" label="Request Service Type">
            {" "}
          </SelectRF>
        </Grid>
        <Grid xs={3}>
          <SelectRF name="ddl_exam_room" label="Exam Room">
            {" "}
          </SelectRF>
        </Grid>
        <Grid xs={6}>
          <LayoutSet1 title={"Online Tab"}>
            <Grid container sx={containerSpacing2CSS}>
              <Grid xs={12} sm={6}>
                <Sheet variant="soft">
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <CheckboxRF
                        label="REGULAR"
                        name="chk_regular"
                      ></CheckboxRF>
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                  </Grid>
                </Sheet>
              </Grid>{" "}
              <Grid xs={12} sm={6}>
                <Sheet variant="soft">
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <CheckboxRF
                        label="REVIST"
                        name="chk_revisit"
                      ></CheckboxRF>
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                  </Grid>
                </Sheet>
              </Grid>
            </Grid>
          </LayoutSet1>
        </Grid>
        <Grid xs={6}>
          {" "}
          <LayoutSet1 title={"Counter Tab"}>
            <Grid container sx={containerSpacing2CSS}>
              <Grid xs={12} sm={6}>
                <Sheet variant="soft">
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <CheckboxRF
                        label="REGULAR"
                        name="chk_regular"
                      ></CheckboxRF>
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                  </Grid>
                </Sheet>
              </Grid>{" "}
              <Grid xs={12} sm={6}>
                <Sheet variant="soft">
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <CheckboxRF
                        label="REVIST"
                        name="chk_revisit"
                      ></CheckboxRF>
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                    <Grid xs={12}>
                      <InputRF name="" placeholder="" />
                    </Grid>
                  </Grid>
                </Sheet>
              </Grid>
            </Grid>
          </LayoutSet1>
        </Grid>
      </Grid>
    </Grid>
  );
};
export default React.memo(Ems_appointment_setup_seg);
Ems_appointment_setup_seg.displayName = "Ems_appointment_setup_seg";
