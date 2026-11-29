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
import EditIcon from "@mui/icons-material/Edit";
import * as allVs from "@acutech_utils/validationSchema";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import {
  ICopyPriceListTabsDetails,
  QuickCode,
} from "./Ibms_item_price_list_entry_form";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetPriceNameListEP } from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";

interface IProps {
  tab_copy_price_list: ICopyPriceListTabsDetails;
}
interface ICopyBtnDetails {
  ddl_existing_price_list_name: string;
  txt_new_price_list_name: string;
  swt_include_org_assignments: boolean;
  dt_effective_date_from: Date | null;
  tgl_price_affect: string;
  txt_change_percent: string;
  tgl_item_status: string;
  txt_new_price_list_id: string;
  ddl_overwrite: string;
  ddl_facility: [];
}
interface IFacilities {
  facility_id: number;
  facility_code: string;
  facility_name: string;
  display_name: string;
  nursing_charge_id: string | null;
  nursing_charge: string | null;
  bed_charge_id: string | null;
  bed_charge: string | null;
  from_date: string;
  to_date: string | null;
  Creation_date: string;
  Created_by: number;
  Last_update_date: string;
  Last_updated_by: number;
  check_out_time: string | null;
  status: boolean;
}
interface IList {
  sl_no: string | number;
  effective_date_from: Date | string;
  effective_date_to: Date;
  price_list_code: string | number;
  price_list_display_name: string | number;
  price_list_id: string | number;
  price_list_name: string | number;
  status: boolean;
  edit: string | number;
}
const Bms_item_price_list_copy_btn_popup_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props.tab_copy_price_list.columns;
  const initValues: ICopyBtnDetails = {
    ddl_existing_price_list_name: "",
    txt_new_price_list_name: "",
    swt_include_org_assignments: false,
    dt_effective_date_from: null,
    tgl_price_affect: "",
    txt_change_percent: "",
    tgl_item_status: "only_active",
    txt_new_price_list_id: "",
    ddl_overwrite: "",
    ddl_facility: [],
  };

  const formMethods = useForm<ICopyBtnDetails>({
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

  const {
    data: facilitiesData,
    refetch: refetchFacilitiesData,
    isFetching: isFacilitiesDataFetching,
    isLoading: isFacilitiesDataLoading,
  } = useQuery({
    queryKey: ["FacilitiesDataKey"],
    queryFn: async () => {
      return await GetFacilitiesEP(true);
    },
  });
  const { data: overWriteList } = useQuery({
    queryKey: ["CopyPriceListoverWriteKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("OVERWRITE_ALLOWED", true, 5, 1);
    },
  });

  const {
    isLoading: isExistingItemPriceLoading,
    data: existingItemPriceData,
    isLoading: itemPriceListLoading,
    error: itemPriceListError,
    isFetching: isExistingItemPriceFetching,
    isError: isExistingItemPriceError,
    isRefetching: isExistingItemPriceRefetching,
    refetch: refetchitemPriceList,
  } = useQuery({
    queryKey: ["ExistingItemPriceKey"],
    queryFn: async () => {
      return await GetPriceNameListEP(null, "", "", "", true);
    },
  });

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.ddl_existing_price_list_name?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{
              order:
                columns?.ddl_existing_price_list_name?.column_sequence_no + 1,
            }}
          >
            <SelectRF
              name="ddl_existing_price_list_name"
              label={
                columns?.ddl_existing_price_list_name?.column_display_name_1
              }
              title={columns?.ddl_existing_price_list_name?.column_tool_tip}
              placeholder={
                columns?.ddl_existing_price_list_name?.column_place_holder
              }
            >
              {existingItemPriceData?.data?.map(
                (item: IList, index: number) => (
                  <Option
                    key={item?.price_list_id}
                    value={item.price_list_name}
                  >
                    {item.price_list_name}
                  </Option>
                )
              )}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_new_price_list_name?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{
              order: columns?.txt_new_price_list_name?.column_sequence_no + 1,
            }}
          >
            <InputRF
              name="txt_new_price_list_name"
              label={columns?.txt_new_price_list_name?.column_display_name_1}
              placeholder={
                columns?.txt_new_price_list_name?.column_place_holder ?? ""
              }
              title={columns?.txt_new_price_list_name?.column_tool_tip ?? ""}
            ></InputRF>
          </Grid>
        )}
        {columns?.swt_include_org_assignments?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{
              order:
                columns?.swt_include_org_assignments?.column_sequence_no + 1,
            }}
          >
            <Stack
              direction={"column"}
              sx={{
                display: "flex",
              }}
            >
              <FormLabelAT>
                {columns?.swt_include_org_assignments?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_include_org_assignments"
                startDecorator={
                  columns?.swt_include_org_assignments?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_include_org_assignments?.column_display_name_3
                }
              />
            </Stack>
          </Grid>
        )}
        {columns?.dt_effective_date_from?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{
              order: columns?.dt_effective_date_from?.column_sequence_no + 1,
            }}
          >
            <DatePickerRF
              name="dt_effective_date_from"
              label={columns?.dt_effective_date_from?.column_display_name_1}
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            ></DatePickerRF>
          </Grid>
        )}
        {columns?.tgl_price_affect?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={6}
            sx={{ order: columns?.tgl_price_affect?.column_sequence_no + 1 }}
          >
            <ToggleButtonGroupRF
              name="tgl_price_affect"
              title={columns?.tgl_price_affect?.column_tool_tip ?? ""}
              label={columns?.tgl_price_affect?.column_display_name_1}
              variant={"soft"}
              color="primary"
            >
              <Button value={"no_change"}>No Change</Button>
              <Button value={"add_percent"}>Add %</Button>
              <Button value={"sub_percent"}>Substract %</Button>
            </ToggleButtonGroupRF>
          </Grid>
        )}
        {columns?.txt_change_percent?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={6}
            sx={{
              order: columns?.txt_change_percent?.column_sequence_no + 1,
            }}
          >
            <InputRF
              name="txt_change_percent"
              label={columns?.txt_change_percent?.column_display_name_1}
              placeholder={
                columns?.txt_change_percent?.column_place_holder ?? ""
              }
              title={columns?.txt_change_percent?.column_tool_tip ?? ""}
            ></InputRF>
          </Grid>
        )}
        {columns?.ddl_overwrite?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{ order: columns?.ddl_overwrite?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_overwrite"
              label={columns?.ddl_overwrite?.column_display_name_1}
              title={columns?.ddl_overwrite?.column_tool_tip}
              placeholder={columns?.ddl_overwrite?.column_place_holder}
            >
              {" "}
              <Option value={"Same As Existing Price List"}>
                Same As Existing Price List
              </Option>
              {overWriteList?.data.map((item: QuickCode, index: number) => (
                <Option key={item?.quick_code_set_id} value={item.value}>
                  {item.description}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_new_price_list_id?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{
              order: columns?.txt_new_price_list_id?.column_sequence_no + 1,
            }}
          >
            <InputRF
              name="txt_new_price_list_id"
              label={columns?.txt_new_price_list_id?.column_display_name_1}
              placeholder={
                columns?.txt_new_price_list_id?.column_place_holder ?? ""
              }
              title={columns?.txt_new_price_list_id?.column_tool_tip ?? ""}
            ></InputRF>
          </Grid>
        )}
        {columns?.tgl_item_status?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{ order: columns?.tgl_item_status?.column_sequence_no + 1 }}
          >
            <ToggleButtonGroupRF
              name="tgl_item_status"
              title={columns?.tgl_item_status?.column_tool_tip ?? ""}
              label={columns?.tgl_item_status?.column_display_name_1}
              variant={"soft"}
              color="primary"
            >
              <Button value={"only_active"}>Only Active</Button>
              <Button value={"all"}>All</Button>
            </ToggleButtonGroupRF>
          </Grid>
        )}
        {columns?.ddl_facility?.column_visibility && (
          <Grid
            xs={12}
            sm={6}
            sx={{ order: columns?.ddl_facility?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_facility"
              label={columns?.ddl_facility?.column_display_name_1}
              title={columns?.ddl_facility?.column_tool_tip ?? ""}
              placeholder={columns?.ddl_facility?.column_place_holder ?? ""}
            >
              <Option value={"Default"}>Default</Option>
              {facilitiesData?.data?.map((item: IFacilities, index: number) => (
                <Option key={item?.facility_code} value={item.facility_code}>
                  {item.facility_name}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Bms_item_price_list_copy_btn_popup_seg);
Bms_item_price_list_copy_btn_popup_seg.displayName =
  "Bms_item_price_list_copy_btn_popup_seg";
