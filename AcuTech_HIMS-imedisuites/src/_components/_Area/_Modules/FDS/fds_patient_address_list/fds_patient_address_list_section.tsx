/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-22 17:16:41
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-14 20:04:38
 */
"use client";
import {
  Button,
  Divider,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  ModalOverflow,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/joy";
import React, { useState } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ListAltIcon from "@mui/icons-material/ListAlt";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import FDS_patient_address_list_card_segment from "./fds_patient_address_list_card_segment";
import FDS_patient_address_list_segment from "./fds_patient_address_list_segment";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IPatientAddressTabs } from "./IPatientAddressListFormRule";
import Fds_patient_registration_form_address_details_segment from "../fds_patient_registration_form/fds_patient_registration_form_address_details_segment";
import { IAddressDetailsRef } from "../fds_patient_registration_form/IRegistrationForm";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
type viewType = "CARD" | "LIST";

export type TAddressFlag = "INSERT" | "UPDATE" | undefined;
export interface IAddressCallbackProps {
  patientId: number | undefined;
  addressId: number | undefined;
  flag: TAddressFlag;
}

const FDS_patient_address_list_section = () => {
  const [viewType, setViewType] = React.useState<viewType>("CARD");
  const addressDetailsRef = React.useRef<IAddressDetailsRef>(null);

  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isAddressModelShow: false,
  });

  const [addressDetails, setAddressDetails] = useState<IAddressCallbackProps>({
    patientId: 0,
    addressId: 0,
    flag: undefined,
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["AddressListUQ"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let addressListRes = await GetUserFormRuleEP("fds_patient_address_list");
      let regFormList = await GetUserFormRuleEP(
        "fds_patient_registration_form",
        JSON.stringify({ tab_names: "tba_registration_form_address_details" })
      );

      const addressListTabs = addressListRes.data[0].tabs;
      const regTabs = regFormList.data[0].tabs;

      return {
        ...addressListRes.data[0],
        tabs: [...addressListTabs, ...regTabs],
      };
    },
  });

  const segmentColValues:
    | IPatientAddressTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IPatientAddressTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_address_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_address_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IPatientAddressTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IPatientAddressTabs;
    }
  }, [formData]);

  const addUpdateAddress = React.useCallback(
    ({ patientId, addressId, flag }: IAddressCallbackProps) => {
      if (flag) {
        setAddressDetails({
          patientId: patientId,
          addressId: addressId,
          flag: flag,
        });
        setSegmentProperty({ ...segmentProperties, isAddressModelShow: true });
      }
    },
    []
  );
  const handleClose = React.useCallback(() => {
    setAddressDetails({ addressId: 0, patientId: 0, flag: undefined });
    setSegmentProperty({ ...segmentProperties, isAddressModelShow: false });
  }, []);

  return (
    <React.Fragment>
      <LayoutSet1
        title={"Your Addresses"}
        toolbar={
          <Grid container>
            <Grid xs={6}>
              <ToggleButtonGroup
                variant={"outlined"}
                size="sm"
                value={viewType}
                onChange={(event, newValue) => {
                  setViewType(newValue as viewType);
                }}
              >
                <Tooltip arrow title="GRID VIEW">
                  <IconButton
                    sx={{ color: viewType === "CARD" ? "teal" : undefined }}
                    value={"CARD"}
                  >
                    <DashboardIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip arrow title="LIST VIEW">
                  <IconButton
                    sx={{ color: viewType === "LIST" ? "teal" : undefined }}
                    value={"LIST"}
                  >
                    <ListAltIcon />
                  </IconButton>
                </Tooltip>
              </ToggleButtonGroup>
            </Grid>
          </Grid>
        }
      >
        {viewType === "CARD" ? (
          <FDS_patient_address_list_card_segment
            addUpdateAddress={addUpdateAddress}
            tab_address_details={segmentColValues?.tab_address_details}
          ></FDS_patient_address_list_card_segment>
        ) : (
          <FDS_patient_address_list_segment
            addUpdateAddress={addUpdateAddress}
            tab_address_details={segmentColValues?.tab_address_details}
          ></FDS_patient_address_list_segment>
        )}
      </LayoutSet1>

      <Modal
        onClose={handleClose}
        open={segmentProperties.isAddressModelShow}

        //fullWidth
        //maxWidth="lg"
      >
        <ModalOverflow>
          <ModalDialog size="sm" sx={{ ...mobileModelCSS, padding: "0px" }}>
            <Grid container spacing={3} maxWidth={"800px"}>
              <Grid xs={12}>
                <Fds_patient_registration_form_address_details_segment
                  ref={addressDetailsRef}
                  layoutSet1Sx={{ margin: 0 }}
                  isCloseButtonVisible={true}
                  handleOnCloseButtonClick={() => {
                    handleClose();
                  }}
                  tba_address_details={
                    segmentColValues?.tba_registration_form_address_details
                  }
                ></Fds_patient_registration_form_address_details_segment>
              </Grid>

              <Grid xs={12}>
                <Divider></Divider>
              </Grid>

              <Grid xs={12} sx={{ padding: "20px" }} container>
                <Grid xs={12} sm={6}>
                  <Button
                    fullWidth
                    color="primary"
                    size="sm"
                    sx={{
                      mr: 1,
                      backgroundColor: "#e6e6e6",
                      cursor: "pointer",
                      minHeight: "0.4rem",
                      "&.Mui-focused, &:hover": {
                        backgroundColor: "Highlight",
                        color: "white",
                      },
                    }}
                    variant="soft"
                    startDecorator={
                      <CloseIcon
                        sx={{
                          fontSize: "16px",
                        }}
                      ></CloseIcon>
                    }
                    onClick={handleClose}
                  >
                    Close
                  </Button>
                </Grid>

                <Grid xs={12} sm={6}>
                  <Button
                    fullWidth
                    color="primary"
                    variant="soft"
                    // onClick={() => {
                    //     setIsLoading(true);
                    //     handleOnSave();
                    // }}
                    size="sm"
                    sx={{
                      backgroundColor: "#e6e6e6",
                      cursor: "pointer",
                      minHeight: "0.4rem",
                      "&.Mui-focused, &:hover": {
                        backgroundColor: "Highlight",
                        color: "white",
                        cursor: "pointer",
                      },
                    }}
                    startDecorator={
                      <SaveIcon
                        sx={{
                          fontSize: "16px",
                        }}
                      ></SaveIcon>
                    }
                  >
                    Save & Close
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </React.Fragment>
  );
};

export default FDS_patient_address_list_section;
