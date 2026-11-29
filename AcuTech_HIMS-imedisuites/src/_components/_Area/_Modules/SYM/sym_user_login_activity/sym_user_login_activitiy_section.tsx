import {
  AutocompleteOption,
  Box,
  Button,
  Chip,
  Grid,
  Option,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/joy";
import React from "react";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import LayoutSubHeader1 from "../../../../_Layouts/LayoutSubHeader1";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import Sym_user_login_activitiy_list_segment from "./sym_user_login_activity_list_segment";
import { GridOn, ListAlt, Search } from "@mui/icons-material";
import { GetUserVisitActivityEP } from "@acutech_WEP/Report/SYM/sym_user_loginsWEB/sym_user_loginsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";

import { format } from "date-fns";
import {
  ActivityFieldType,
  IInitValue,
  IUser,
  IUserActivityAuditRef,
  IUserActivityFilterTab,
  IUserActivityType,
} from "./Isym_user_login_activity";
import { IUserActivityJson } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/Isym_user_login_web_page_activityWEB";
import { InsertUserActivityEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import Sym_user_login_activity_table_segment from "./sym_user_login_activity_table_segment";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import SelectRF from "@acutech_lib/SelectRF";
import * as allVs from "@acutech_utils/validationSchema";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { toast } from "react-toastify";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);
const Sym_user_login_activitiy_section = () => {
  const initValues: IInitValue = {
    searchText: "",
    atc_user_name: null,
    dt_from_date: new Date(),
    dt_to_date: new Date(),
    ddl_user_activity_type: null,
  };
  const methods = useForm<IInitValue>({
    defaultValues: initValues,
  });

  const {
    getValues,
    handleSubmit,
    setValue,
    watch,
    //  formState: { isValid: fromIsValid,errors },
  } = methods;

  const [isList, setIsList] = React.useState(true);
  const [listOrGrid, setListOrGrid] = React.useState<string | null>("default");



  const fromDateWatch = watch("dt_from_date");
  const toDateWatch = watch("dt_to_date");

  console.log("fromDateWatch", fromDateWatch, toDateWatch)

  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSearching: false,
    isUpdate: false,
  });

  const {
    data: formData,
    isError: isFormError,
  } = useQuery({
    queryKey: ["sym_user_login_activity_report001"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_user_login_activity_report");

      if (res) {
        console.log("formrules", res);
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const {
    data: rowData,
    refetch: listRefresh,
  } = useQuery({
    queryKey: ["userVisitActivity"],
    refetchOnWindowFocus: false,
    enabled: false,
    queryFn: async () => {
      const vAllValues = getValues();
      const uId = vAllValues?.atc_user_name?.user_id;
      const userId: number = uId ? Number(uId) : 0;

      let userActivityDetail = await GetUserVisitActivityEP(
        userId,
        format(vAllValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm"),
        format(vAllValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm"),
        vAllValues?.ddl_user_activity_type?.toString() === undefined
          ? ""
          : vAllValues?.ddl_user_activity_type?.toString()
      );
      setSegmentProperty({ ...segmentProperties, isLoading: false });
      return userActivityDetail.data.LOGIN_ACTIVITY;
    },
  });

  const segmentColValues: IUserActivityFilterTab | undefined =
    React.useMemo(() => {
      const segmentValues: IUserActivityFilterTab = {};

      if (!isFormError && formData) {
        for (const [, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tba_user_login_activity_filter"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tba_user_login_activity_filter"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IUserActivityFilterTab),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IUserActivityFilterTab;
      }
    }, [formData]);

  const handleUserActivityAudit = async () => {

    var userActivityJson: IUserActivityJson = {
      json_user_activity: JSON.stringify([
        {
          web_page_id: 0,
          web_page_name: window.location.pathname.substring(1),
          activity_type: "VISIT",
          module_name: window.location.pathname.substring(1, 4),
          argument_1: "",
          argument_2: "",
          argument_3: "",
          argument_4: "",
          referrer_url: document.referrer,
        },
      ]),
    };

    let res = await InsertUserActivityEP(userActivityJson);
    return res;
  };


  React.useEffect(() => {
    if (segmentColValues) {

      let columnDefaultValue = segmentColValues?.tba_user_login_activity_filter?.columns?.ddl_user_activity_type?.column_default_value;
      let separatedArray: string[] | undefined = columnDefaultValue?.split(',');
      setValue("ddl_user_activity_type", separatedArray);

      handleUserActivityAudit();
    }
  }, [segmentColValues]);



  const { isLoading: isUserActivityTypeLoading, data: userActivityTypeList } =
    useQuery({
      queryKey: ["userActivityTypeList00012"],

      queryFn: async () => {
        return await GetQuickCodesEP("USER_ACTIVITY_TYPES", true, 5, 1);
      },
    });


  const handleOnSearchClick = async () => {


    await handleSubmit(

      () => {
        listRefresh();

      },
      (param: FieldErrors<IInitValue>) => {

        const fieldError = Object.keys(param)[0] as unknown as IInitValue;
        const eProperty = fieldError as unknown as keyof FieldErrors<IInitValue>;
        toast.error(param[eProperty]?.message);

      }

    )();

  };

  const handleOnChangeListOrGrid = (isList: boolean) => {

    if (isList) {
      setIsList(true);
    } else {
      setIsList(false);
    }
  };
  const columns = segmentColValues?.tba_user_login_activity_filter?.columns;


  const fieldValidations = React.useCallback(
    (flag: ActivityFieldType) => {
      const defaultReturn = undefined;
      switch (flag) {
        case "USER_NAME": {
          return columns?.atc_user_name?.column_visibility &&
            columns?.atc_user_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_user_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.atc_user_name?.column_display_name_1,
                columns?.atc_user_name?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "FROM_DATE": {
          return columns?.dt_from_date?.column_visibility &&
            columns?.dt_from_date?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_from_date
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_from_date?.column_display_name_1,
                columns?.dt_from_date?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TO_DATE": {
          return columns?.dt_to_date?.column_visibility &&
            columns?.dt_to_date?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_to_date
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_to_date?.column_display_name_1,
                columns?.dt_to_date?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ACTIVITY_TYPE": {
          return columns?.ddl_user_activity_type?.column_visibility &&
            columns?.ddl_user_activity_type?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_user_activity_type
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_user_activity_type?.column_display_name_1,
                columns?.ddl_user_activity_type?.column_not_null
              ),
            }
            : defaultReturn;
        }
        default: {
          defaultReturn;
        }
      }
    },
    [columns]
  );


  return (
    <Box
      className="box"
      sx={{
        width: { xs: "98%", sm: "90%", md: "85%", lg: "70%", xl: "70%" },
        height: "100vh",
      }}
      borderRadius={"4px"}
      margin={"0 auto"}
    >
      {segmentColValues?.tba_user_login_activity_filter?.tab_visibility && (
        <LayoutSubHeader1
          page_name={segmentColValues?.display_name ?? ""}
          rightToolbarSx={{ width: "100%" }}
          rightToolbar={
            <FormProvider {...methods}>
              <Grid container spacing={1} sx={{ width: "100%" }}>
                {columns?.dt_from_date?.column_visibility && (
                  <Grid
                    xs={12}
                    md={3}
                    sm={3}
                    lg={3.5}
                    sx={{ order: columns?.dt_from_date?.column_sequence_no }}
                  >
                    <DateTimePickerRF
                      fullWidth
                      maxDate={toDateWatch}
                      maxTime={toDateWatch}
                      title={columns?.dt_from_date?.column_tool_tip}
                      placeholder={columns?.dt_from_date?.column_place_holder}
                      label={
                        segmentColValues?.tba_user_login_activity_filter
                          ?.columns?.dt_from_date?.column_display_name_1
                      }
                      name="dt_from_date"
                      format="dd/MM/yyyy hh:mm a"
                    />
                  </Grid>
                )}
                {columns?.dt_to_date?.column_visibility && (
                  <Grid
                    xs={12}
                    md={3}
                    sm={3}
                    lg={3.5}

                    sx={{ order: columns?.dt_to_date?.column_sequence_no }}
                  >
                    <DateTimePickerRF
                      fullWidth
                      minDate={fromDateWatch}
                      maxDate={new Date()}
                      maxTime={new Date()}
                      disableFuture
                      title={columns?.dt_to_date?.column_tool_tip}
                      placeholder={columns?.dt_to_date?.column_place_holder}
                      label={
                        segmentColValues?.tba_user_login_activity_filter
                          ?.columns?.dt_to_date?.column_display_name_1
                      }
                      name="dt_to_date"
                      format="dd/MM/yyyy hh:mm a"
                    />
                  </Grid>
                )}
                {columns?.atc_user_name?.column_visibility && (
                  <Grid
                    xs={12}
                    md={6}
                    sm={6}
                    lg={5}
                    sx={{ order: columns?.atc_user_name?.column_sequence_no }}
                  >
                    <AutoCompleteRF

                      rules={fieldValidations("USER_NAME")}
                      //  title={columns?.atc_user_name?.column_tool_tip}
                      //  placeholder={columns?.atc_user_name?.column_place_holder}

                      name="atc_user_name"
                      label={
                        segmentColValues?.tba_user_login_activity_filter
                          ?.columns?.atc_user_name?.column_display_name_1
                      }
                      optionList={[]}
                      apiFn={() => {

                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/SYM/sym_user_login_web_page_activities/GetAllUsers`;
                      }}
                      getOptionLabel={(option: IUser) => `${option.user_name}`}
                      isOptionEqualToValue={(option: IUser, value: IUser) =>
                        option.user_name === value.user_name
                      }
                      renderOption={(
                        propss: Omit<
                          React.HTMLAttributes<HTMLLIElement>,
                          "color"
                        >,
                        option: IUser
                      ) => (
                        <AutocompleteOption {...propss} key={option.user_id}>
                          {option.user_name}
                        </AutocompleteOption>
                      )}
                      defaultValue={null}
                    ></AutoCompleteRF>

                  </Grid>
                )}

                {columns?.ddl_user_activity_type?.column_visibility && (
                  <Grid
                    xs={12}
                    md={10}
                    sm={10}
                    sx={{
                      order:
                        columns?.ddl_user_activity_type?.column_sequence_no,
                    }}
                  >
                    <SelectRF
                      title={columns?.ddl_user_activity_type?.column_tool_tip}
                      placeholder={
                        columns?.ddl_user_activity_type?.column_place_holder
                      }
                      label={
                        segmentColValues?.tba_user_login_activity_filter
                          ?.columns?.ddl_user_activity_type
                          ?.column_display_name_1
                      }
                      name="ddl_user_activity_type"
                      multiple
                      // defaultValue={["Log In ,Visit"]}
                      renderValue={(selected: IUserActivityType[]) => (
                        <Box sx={{ display: "flex", gap: "0.25rem" }}>
                          {selected.map((selectedOption: IUserActivityType) => (
                            <Chip key={selectedOption.quick_code_value_id} variant="soft" sx={{ color: "teal" }}>
                              {selectedOption.value}
                            </Chip>
                          ))}
                        </Box>
                      )}
                      sx={{
                        minWidth: "15rem",
                      }}
                      slotProps={{
                        listbox: {
                          sx: {
                            width: "100%",
                          },
                        },
                      }}
                    >
                      {!isUserActivityTypeLoading && userActivityTypeList?.data
                        ? userActivityTypeList?.data.map(
                          (x: IUserActivityType) => (
                            <Option
                              key={x.quick_code_value_id}
                              value={x.value.toString()}
                            >
                              {x.description}
                            </Option>
                          )
                        )
                        : null}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.btn_search?.column_visibility && (
                  <Grid
                    xs={12}
                    md={2}
                    sm={2}
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      order: columns?.dt_to_date?.column_sequence_no,
                    }}
                  >
                    <Box
                      sx={{
                        alignSelf: "self-end",
                      }}
                    >
                      <Button
                        loading={segmentProperties.isLoading}
                        loadingPosition="start"
                        size="sm"
                        sx={{
                          fontSize: "12px",
                          marginLeft: "4px",
                          minHeight: "4vh",
                          maxHeight: "30px",
                        }}
                        color="primary"
                        onClick={() => {
                          setSegmentProperty({
                            ...segmentProperties,
                            isLoading: true,
                          });
                          handleOnSearchClick();
                        }}
                        startDecorator={
                          <Search
                            sx={{
                              ...iconSize_15px,
                            }}
                          />
                        }
                      >
                        {segmentProperties.isLoading
                          ? "Searching..."
                          : segmentColValues?.tba_user_login_activity_filter
                            ?.columns?.btn_search?.column_display_name_1}
                      </Button>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </FormProvider>
          }
        ></LayoutSubHeader1>
      )}

      {segmentColValues?.tba_user_login_activity_details?.tab_visibility && (
        <Grid xs={12}>
          <LayoutSet1
            emptyMessage="No data found"
            isEmpty={!rowData}
            isLoading={isList && segmentProperties?.isLoading}
            title="User Activity Report"
            sx={{ width: "100%" }}
            toolbar={
              <ToggleButtonGroup
                variant="soft"
                value={listOrGrid}
                onChange={(event, newValue) => {
                  setListOrGrid(newValue);
                }}
              >
                {segmentColValues?.tba_user_login_activity_details?.columns
                  ?.lbl_list?.column_visibility && (
                    <Tooltip
                      title={
                        segmentColValues?.tba_user_login_activity_details?.columns
                          ?.lbl_list?.column_tool_tip
                      }
                      size="sm"
                      variant="soft"
                    >
                      <Button
                        value="default"
                        sx={{
                          minHeight: "0rem",
                          height: "28px",
                        }}
                        onClick={() => {
                          handleOnChangeListOrGrid(true);
                        }}
                      >
                        <ListAlt></ListAlt>
                      </Button>
                    </Tooltip>
                  )}
                {segmentColValues?.tba_user_login_activity_details?.columns
                  ?.lbl_table?.column_visibility && (
                    <Tooltip
                      title={
                        segmentColValues?.tba_user_login_activity_details?.columns
                          ?.lbl_table?.column_tool_tip
                      }
                      size="sm"
                      variant="soft"
                    >
                      <Button
                        value="Grid"
                        sx={{
                          minHeight: "0rem",
                          height: "28px",
                        }}
                        onClick={() => {
                          handleOnChangeListOrGrid(false);
                        }}
                      >
                        <GridOn></GridOn>
                      </Button>
                    </Tooltip>
                  )}
              </ToggleButtonGroup>
            }
          >
            {isList === true ? (
              <Sym_user_login_activitiy_list_segment
                segmentLabelDetails={
                  segmentColValues?.tba_user_login_activity_details
                }
                rowData={rowData}
                isLoading={segmentProperties?.isLoading}
              ></Sym_user_login_activitiy_list_segment>
            ) : (
              <Sym_user_login_activity_table_segment
                segmentLabelDetails={
                  segmentColValues?.tba_user_login_activity_details
                }
                rowData={rowData}
                isLoading={segmentProperties?.isLoading}
              ></Sym_user_login_activity_table_segment>
            )}
          </LayoutSet1>
        </Grid>
      )}
    </Box>
  );
};

export default Sym_user_login_activitiy_section;
