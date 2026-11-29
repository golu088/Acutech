"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  Button,
  Grid,
  IconButton,
  Option,
  Stack,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import Ems_provider_detail_type1_templete_seg from "./ems_provider_detail_type1_templete_seg";
import { Tab, TabList, TabPanel, Tabs, tabClasses } from "@mui/joy";
import Ems_provider_clinical_services_seg from "./ems_provider_clinical_services_seg";
import Ems_provider_homecare_services_seg from "./ems_provider_homecare_services_seg";
import EditIcon from "@mui/icons-material/Edit";
import {
  IClinicalServicesTabDetails,
  IHealthCareServiceTabDetails,
  IHealthCareTableTabDetails,
  IIPDFeeSetupTabDetails,
  IOPDFeeSetupTabDetails,
  IServicesTabDetails,
} from "./Iems_provider_fee_setup_sec";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import Ems_opd_fee_setup_seg from "./ems_opd_fee_setup_seg";
import Ems_ipd_fee_setup_seg from "./ems_ipd_fee_setup_seg";
import Ems_appointment_setup_seg from "./ems_appointment_setup_seg";
interface IProps {
  tab_services?: IServicesTabDetails;
  tab_clinical_services?: IClinicalServicesTabDetails;
  tab_ipd_fee_setups?: IIPDFeeSetupTabDetails;
  tab_opd_fee_setups?: IOPDFeeSetupTabDetails;
  tab_healthcare_services?: IHealthCareServiceTabDetails;
  tab_healthcare_service_table?: IHealthCareTableTabDetails;
}
interface IProviderDetails {
  ddl_provider_type: string;
  atc_provider_name: string;
  ddl_location: string;
}
interface ICommodity {
  reference_id: string | number | null;
  product_family_id: number | null;
  product_family_name: string | null;
  product_family_code: string | null;
  sponsor_reference_id: number | null;
}
const Ems_provider_services_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IProviderDetails = {
    ddl_provider_type: "",
    atc_provider_name: "",
    ddl_location: "",
  };

  const formMethods = useForm<IProviderDetails>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;

  const disTypeData = [
    { value: "amount", label: "Amount" },
    { value: "percent", label: "Percent" },
  ];
  const IPDRef = React.useRef<null>(null);
  const sRef = React.useRef<null>(null);
  return (
    <FormProvider {...formMethods}>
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
            name="tab_opd_fee_setup"
            disableIndicator
            variant="soft"
            sx={{ borderRadius: "0px", flexGrow: 1 }}
          >
            {"OPD Fee Setup"}
          </Tab>
          <Tab
            name="tab_ipd_fee_setup"
            disableIndicator
            variant="soft"
            sx={{ borderRadius: "0px", flexGrow: 1 }}
          >
            {"IPD Fee Setup"}
          </Tab>
          <Tab
            name="tab_appointment_setup"
            disableIndicator
            variant="soft"
            sx={{ borderRadius: "0px", flexGrow: 1 }}
          >
            {"Appointment Setup"}
          </Tab>
          {/* {props?.tab_clinical_services?.tab_visibility && (
            <Tab
              name="tab_clinical_services"
              disableIndicator
              variant="soft"
              sx={{ borderRadius: "0px", flexGrow: 1 }}
            >
              {props?.tab_clinical_services?.tab_display_name_1}
            </Tab>
          )}
          {props?.tab_healthcare_services?.tab_visibility && (
            <Tab
              name="tab_healthcare_services"
              disableIndicator
              variant="soft"
              sx={{ borderRadius: "0px", flexGrow: 1 }}
            >
              {props?.tab_healthcare_services?.tab_display_name_1}
            </Tab>
          )} */}
        </TabList>
        <TabPanel keepMounted value={0} data-test-id="tab_opd_fee_setup">
          <Ems_opd_fee_setup_seg />
        </TabPanel>
        <TabPanel keepMounted value={1} data-test-id="tab_clinical_services">
          <Ems_ipd_fee_setup_seg
            tab_ipd_fee_setups={props?.tab_ipd_fee_setups}
            ref={IPDRef}
          />
          {/* <Ems_provider_clinical_services_seg
            ref={rRef}
            tab_clinical_services={props?.tab_clinical_services}
            tab_ipd_fee_setups={props?.tab_ipd_fee_setups}
            tab_opd_fee_setups={props?.tab_opd_fee_setups}
          /> */}
        </TabPanel>

        <TabPanel keepMounted value={2} data-test-id="tab_healthcare_services">
          {/* <Ems_provider_homecare_services_seg
            ref={sRef}
            tab_healthcare_services={props?.tab_healthcare_services}
            tab_healthcare_service_table={props.tab_healthcare_service_table}
          /> */}
          <Ems_appointment_setup_seg />
        </TabPanel>
      </Tabs>
    </FormProvider>
  );
};
export default React.memo(Ems_provider_services_seg);
Ems_provider_services_seg.displayName = "Ems_provider_services_seg";
