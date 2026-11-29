"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  Avatar,
  Box,
  Grid,
  IconButton,
  ListItemDecorator,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import {
  containerSpacing2CSS,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import Ems_provider_clinical_opd_fee_setup_seg from "./ems_provider_clinical_opd_fee_setup_seg";
import Ems_provider_clinical_ipd_fee_setup_seg from "./ems_provider_clinical_ipd_fee_setup_seg";
import InfoIcon from "@mui/icons-material/Info";
import { Backdrop } from "@mui/material";
import { ReferenceType } from "@floating-ui/react";
import Ems_provider_clinical_opd_emergency_popover_seg from "./ems_provider_clinical_opd_emergency_popover_seg";
import Ems_provider_clinical_opd_ragular_popover_seg from "./ems_provider_clinical_opd_ragular_popover_seg";
import {
  IClinicalServicesTabDetails,
  IIPDFeeSetupTabDetails,
  IOPDFeeSetupTabDetails,
} from "./Iems_provider_fee_setup_sec";
import * as allVs from "@acutech_utils/validationSchema";
interface IProps {
  tab_clinical_services?: IClinicalServicesTabDetails;
  tab_ipd_fee_setups?: IIPDFeeSetupTabDetails;
  tab_opd_fee_setups?: IOPDFeeSetupTabDetails;
}
interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}
interface IProviderDetails {
  ddl_location: string;
  atc_default_opd_regular_fee: ICommodity;
  ddl_default_opd_emergency_fee: string;
}
interface ICommodity {
  value: string | number | null;
  item_code: string | null;
  price: string | null;
  item_name: string | null;
  label: string;
}
type AdditionalFieldType =
  | "LOCATION"
  | "DEFAULT_OPD_RAGULAR_FEE"
  | "DEFAULT_OPD_EMERGENCY_FEE";

const Ems_provider_clinical_services_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IProviderDetails = {
    ddl_location: "",
    atc_default_opd_regular_fee: {
      value: "",
      item_code: "",
      price: "",
      item_name: "",
      label: "",
    },
    ddl_default_opd_emergency_fee: "",
  };
  const formMethods = useForm<IProviderDetails>({
    defaultValues: initValues,
  });
  const columns = props?.tab_clinical_services?.columns;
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
    { value: "amount", label: "A.P Clinic" },
    { value: "percent", label: "SMT Hospital" },
  ];

  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
        case "LOCATION": {
          return columns?.ddl_location?.column_visibility &&
            columns?.ddl_location?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_location
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_location?.column_display_name_1,
                  columns?.ddl_location?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DEFAULT_OPD_RAGULAR_FEE": {
          return columns?.atc_default_opd_ragular_fee?.column_visibility &&
            columns?.atc_default_opd_ragular_fee?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_default_opd_ragular_fee
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_default_opd_ragular_fee?.column_display_name_1,
                  columns?.atc_default_opd_ragular_fee?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DEFAULT_OPD_EMERGENCY_FEE": {
          return columns?.ddl_default_opd_emergency_fee?.column_visibility &&
            columns?.ddl_default_opd_emergency_fee
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_default_opd_emergency_fee
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_default_opd_emergency_fee?.column_display_name_1,
                  columns?.ddl_default_opd_emergency_fee?.column_not_null
                ),
              }
            : defaultReturn;
        }
        default:
          defaultReturn;
      }
    },
    [columns]
  );
  const [opdPopoverService, setOpdPopoverService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: (EventTarget & HTMLButtonElement) | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
  });
  const [opdPopRefData, setOpdPopRefData] = React.useState<IFloadingRefs>();
  const handlePopOverCallback = React.useCallback((refid: IFloadingRefs) => {
    setOpdPopRefData(refid);
  }, []);

  const [
    opdRagularPopoverService,
    setOpdRagularPopoverService,
  ] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: (EventTarget & HTMLButtonElement) | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
  });
  const [opdRagularPopRefData, setOpdRagularPopRefData] = React.useState<
    IFloadingRefs
  >();
  const handleOpdRagularPopOverCallback = React.useCallback(
    (refid: IFloadingRefs) => {
      setOpdRagularPopRefData(refid);
    },
    []
  );
  const handleOnClickOpdRagularBtn = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setOpdRagularPopoverService({
      isPopper: true,
      removeIndex: 1,
      referenceElement: event.currentTarget,
    });
  };
  const handleOnClickOpdRagularBtnClose = () => {
    setOpdRagularPopoverService({
      ...opdRagularPopoverService,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
  };

  const handleOnClickOpdBtn = (event: React.MouseEvent<HTMLButtonElement>) => {
    setOpdPopoverService({
      isPopper: true,
      removeIndex: 1,
      referenceElement: event.currentTarget,
    });
  };
  const handleOnClickOpdBtnClose = () => {
    setOpdPopoverService({
      ...opdPopoverService,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
  };
  const pcoRef = React.useRef<null>(null);
  const pceRef = React.useRef<null>(null);
  const pcssRef = React.useRef<null>(null);
  const pcqqRef = React.useRef<null>(null);
  const showOpdPoper = opdPopoverService.isPopper && (
    <React.Fragment>
      <Backdrop
        // className={classes.backdrop}
        sx={{ zIndex: 999 }}
        open={opdPopoverService.isPopper}
      >
        {" "}
      </Backdrop>

      <Ems_provider_clinical_opd_emergency_popover_seg
        ref={pceRef}
        opdPopoverService={opdPopoverService}
        handlePopOverCallback={handlePopOverCallback}
        handleOnClickOpdBtnClose={handleOnClickOpdBtnClose}
      />
    </React.Fragment>
  );

  const showOpdRagularPoper = opdRagularPopoverService.isPopper && (
    <React.Fragment>
      <Backdrop
        // className={classes.backdrop}
        sx={{ zIndex: 999 }}
        open={opdRagularPopoverService.isPopper}
      >
        {" "}
      </Backdrop>

      <Ems_provider_clinical_opd_ragular_popover_seg
        ref={pcoRef}
        opdRagularPopoverService={opdRagularPopoverService}
        handleOpdRagularPopOverCallback={handleOpdRagularPopOverCallback}
        handleOnClickOpdRagularBtnClose={handleOnClickOpdRagularBtnClose}
      />
    </React.Fragment>
  );
  const options = [
    {
      value: "1",
      label: "Eric",
      src: "/static/images/avatar/1.jpg",
      item_name: "Item-1",
      price: "121",
      item_code: "J213",
    },
    {
      value: "2",
      label: "Smith",
      src: "/static/images/avatar/2.jpg",
      item_name: "Item-2",
      price: "123",
      item_code: "I324",
    },
    {
      value: "3",
      label: "Erika",
      src: "/static/images/avatar/3.jpg",
      item_name: "Item-3",
      price: "124",
      item_code: "K456",
    },
  ];
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {props?.tab_clinical_services?.columns?.ddl_location
          ?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{
              order:
                props?.tab_clinical_services?.columns?.ddl_location
                  ?.column_sequence_no,
            }}
          >
            <SelectRF
              name="ddl_location"
              title={
                props?.tab_clinical_services?.columns?.ddl_location
                  ?.column_tool_tip
              }
              label={
                props?.tab_clinical_services?.columns?.ddl_location
                  ?.column_display_name_1
              }
              placeholder={
                props?.tab_clinical_services?.columns?.ddl_location
                  ?.column_place_holder
              }
            >
              {disTypeData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {props?.tab_clinical_services?.columns?.atc_default_opd_ragular_fee
          ?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{
              order:
                props?.tab_clinical_services?.columns
                  ?.atc_default_opd_ragular_fee?.column_sequence_no,
            }}
          >
            <AutoCompleteRF<ICommodity>
              endDecorator={
                <IconButton
                  ref={opdRagularPopRefData?.setReference}
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) =>
                    handleOnClickOpdRagularBtn(event)
                  }
                  sx={inputEndDecorator2CSS}
                >
                  <InfoIcon fontSize="small" />
                </IconButton>
              }
              // filterSelectedOptions={true}
              // multiple
              name="atc_default_opd_regular_fee"
              label={
                props?.tab_clinical_services?.columns
                  ?.atc_default_opd_ragular_fee?.column_display_name_1
              }
              // apiFn={() => {

              //     // return `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_product_families/GetProductFamiliesItems?flag_for=PURCHASABLE_ITEM&json_filter={"Get": "ALL_PURCHASABLE_ITEM"}&status=true`;
              // }}
              optionList={options}
              getOptionLabel={(option: ICommodity) => `${option.item_name}`}
              isOptionEqualToValue={(option: ICommodity, value: ICommodity) =>
                option.item_code === value.item_code
              }
              renderOption={(
                propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                option: ICommodity
              ) => (
                <AutocompleteOption {...propss} key={option.value}>
                  <ListItemDecorator>
                    <Avatar
                      sx={{
                        bgcolor: "teal",
                        color: "#ffffff",
                        width: 24,
                        height: 24,
                        fontWeight: 400,
                        alignItems: "center",
                      }}
                      size="sm"
                    >
                      {option.label.charAt(0).toUpperCase()}
                    </Avatar>
                  </ListItemDecorator>
                  <Stack
                    display="flex"
                    pl={0.5}
                    alignItems="flex-start"
                    spacing={0.2}
                  >
                    <Typography
                      color="danger"
                      sx={{
                        fontSize: { xs: "0.715rem", sm: "0.715rem" },
                        fontWeight: "bold",
                      }}
                      lineHeight={1.3}
                    >
                      {option.item_name}
                    </Typography>

                    <Box lineHeight={0.5}>
                      <Typography
                        color="neutral"
                        lineHeight={0.5}
                        level="title-md"
                        sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                      >
                        {"Price :"} {option.price} | {"Item Code :"}
                        {option.item_code}
                      </Typography>
                    </Box>
                  </Stack>
                </AutocompleteOption>
              )}
              defaultValue={null}
            ></AutoCompleteRF>
          </Grid>
        )}
        {props?.tab_clinical_services?.columns?.ddl_default_opd_emergency_fee
          ?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{
              order:
                props?.tab_clinical_services?.columns
                  ?.ddl_default_opd_emergency_fee?.column_sequence_no,
            }}
          >
            <SelectRF
              name="ddl_default_opd_emergency_fee"
              title={
                props?.tab_clinical_services?.columns
                  ?.ddl_default_opd_emergency_fee?.column_tool_tip
              }
              label={
                props?.tab_clinical_services?.columns
                  ?.ddl_default_opd_emergency_fee?.column_display_name_1
              }
              placeholder={
                props?.tab_clinical_services?.columns
                  ?.ddl_default_opd_emergency_fee?.column_place_holder
              }
              endDecorator={
                <IconButton
                  ref={opdPopRefData?.setReference}
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) =>
                    handleOnClickOpdBtn(event)
                  }
                  sx={inputEndDecorator2CSS}
                >
                  <InfoIcon fontSize="small" />
                </IconButton>
              }
            >
              {disTypeData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {props?.tab_opd_fee_setups?.tab_visibility && (
          <Grid
            xs={12}
            sx={{ order: props?.tab_opd_fee_setups?.tab_sequence_no }}
          >
            <Ems_provider_clinical_opd_fee_setup_seg
              ref={pcqqRef}
              tab_opd_fee_setups={props?.tab_opd_fee_setups}
            />
          </Grid>
        )}
        {props?.tab_ipd_fee_setups?.tab_visibility && (
          <Grid
            xs={12}
            sx={{ order: props?.tab_ipd_fee_setups?.tab_sequence_no }}
          >
            <Ems_provider_clinical_ipd_fee_setup_seg
              ref={pcssRef}
              tab_ipd_fee_setups={props.tab_ipd_fee_setups}
            />
          </Grid>
        )}
      </Grid>
      {showOpdPoper}
      {showOpdRagularPoper}
    </FormProvider>
  );
};
export default React.memo(Ems_provider_clinical_services_seg);
Ems_provider_clinical_services_seg.displayName =
  "Ems_provider_clinical_services_seg";
