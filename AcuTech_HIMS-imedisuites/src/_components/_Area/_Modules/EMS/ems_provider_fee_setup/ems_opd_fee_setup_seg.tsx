import {
  containerSpacing2CSS,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import {
  Button,
  Grid,
  Tab,
  tabClasses,
  Table,
  TabList,
  TabPanel,
  Tabs,
} from "@mui/joy";
import * as React from "react";

const Ems_opd_fee_setup_seg = () => {
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12} display={"flex"} justifyContent={"flex-end"}>
        <Button>Save</Button>
      </Grid>
      <Grid xs={12} sm={4} md={3}>
        <InputRF name="txt_seq_num" label={"Seq. No."}></InputRF>
      </Grid>
      <Grid xs={12} sm={4} md={3}>
        <DateTimePickerRF
          name="dt_valid_from"
          label={"Valid From"}
        ></DateTimePickerRF>
      </Grid>{" "}
      <Grid xs={12} sm={4} md={3}>
        <SelectRF name="ddl_department" label={"Department"}></SelectRF>
      </Grid>{" "}
      <Grid xs={12} sm={4} md={3}>
        <SelectRF name="ddl_employee" label={"Doctor"}></SelectRF>
      </Grid>{" "}
      <Grid xs={12} sm={4} md={3}>
        <SelectRF name="ddl_item_name" label={"Item Name"}></SelectRF>
      </Grid>
      <Grid xs={12} sm={4} md={3}>
        <DateTimePickerRF
          name="dt_valid_to"
          label={"Valid To"}
        ></DateTimePickerRF>
      </Grid>{" "}
      <Grid xs={12} sm={4} md={3}>
        <SelectRF name="ddl_visit_type" label={"Visit Type"}></SelectRF>
      </Grid>
      <Grid xs={12} display={"flex"} justifyContent={"flex-end"}>
        <Button>+ Add</Button>
      </Grid>
      <Grid xs={12}>
        <Tabs
          variant="outlined"
          aria-label="Pricing plan"
          orientation={"horizontal"}
          defaultValue={0}
          sx={{
            // width: 343,
            borderRadius: "lg",
            boxShadow: "sm",
            overflow: "auto",
          }}
        >
          <TabList
            disableUnderline
            tabFlex={1}
            sx={{
              [`& .${tabClasses.root}`]: {
                fontSize: "sm",
                fontWeight: "lg",
                [`&[aria-selected="true"]`]: {
                  color: "primary.500",
                  bgcolor: "background.surface",
                },
                [`&.${tabClasses.focusVisible}`]: {
                  outlineOffset: "-4px",
                },
              },
            }}
          >
            <Tab
              name="tab_active_only"
              disableIndicator
              variant="soft"
              sx={{ borderRadius: "0px", flexGrow: 1 }}
            >
              {"Active Only"}
            </Tab>
            <Tab
              name="tab_all"
              disableIndicator
              variant="soft"
              sx={{ borderRadius: "0px", flexGrow: 1 }}
            >
              {"All"}
            </Tab>
          </TabList>
          <TabPanel keepMounted value={0} data-test-id="tab_opd_fee_setup">
            <Table
              size="sm"
              className="list_table"
              stickyHeader
              sx={{ ...CSSTableHeader1, width: "100%" }}
              borderAxis="both"
            >
              <thead>
                <tr>
                  <ColumnTH1 sx={{ width: "35px", textAlign: "center" }}>
                    {"Seq."}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "45px", textAlign: "center" }}>
                    {"Visit Type"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                    {"Item Name"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                    {" "}
                    {"From"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                    {"To"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "100px", textAlign: "center" }}>
                    {" "}
                    {"Department"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                    {"Doctor"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                    {"Action"}
                  </ColumnTH1>
                </tr>
              </thead>
              <tbody>
                <td>1</td> <td>ab</td> <td>consultation</td> <td>20-07-2026</td>{" "}
                <td>20-07-2026</td>
                <td>Pathology</td> <td>Sujit Kumar</td>
              </tbody>
            </Table>
          </TabPanel>
          <TabPanel keepMounted value={1} data-test-id="tab_clinical_services">
            <Table
              size="sm"
              className="list_table"
              stickyHeader
              sx={{ ...CSSTableHeader1, width: "100%" }}
              borderAxis="both"
            >
              <thead>
                <tr>
                  <ColumnTH1 sx={{ width: "35px", textAlign: "center" }}>
                    {"Seq."}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "45px", textAlign: "center" }}>
                    {"Visit Type"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                    {"Item Name"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                    {" "}
                    {"From"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                    {"To"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "100px", textAlign: "center" }}>
                    {" "}
                    {"Department"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                    {"Doctor"}
                  </ColumnTH1>

                  <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                    {"Action"}
                  </ColumnTH1>
                </tr>
              </thead>
              <tbody>
                <td>1</td> <td>ab</td> <td>consultation</td> <td>20-07-2026</td>{" "}
                <td>20-07-2026</td>
                <td>Pathology</td> <td>Sujit Kumar</td>
              </tbody>
            </Table>
          </TabPanel>
        </Tabs>
      </Grid>
    </Grid>
  );
};
export default React.memo(Ems_opd_fee_setup_seg);
Ems_opd_fee_setup_seg.displayName = "Ems_opd_fee_setup_seg";
