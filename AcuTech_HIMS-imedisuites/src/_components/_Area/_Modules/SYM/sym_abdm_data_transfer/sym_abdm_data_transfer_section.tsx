import { AutocompleteOption, Avatar, Box, Button, Divider, Grid, ListItemContent, ListItemDecorator, Option, Stack, Typography } from '@mui/joy';
import React from 'react'
import Sym_abdm_data_transfer_header from './sym_abdm_data_transfer_header';
import ActionContainer from '@acutech_CONTAINTER/ActionContainer';
import { containerSpacing1CSS, containerSpacing2CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer';
import SelectRF from '@acutech_lib/SelectRF';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Sym_abdm_data_transfer_aggrid from './sym_abdm_data_transfer_aggrid';
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { ABDMDataUploaderRequestModel, IAbdmDataLinkTransPermission, IDataTrasnferStatus } from './Isym_abdm_data_transfer';
import SendIcon from '@mui/icons-material/Send';
import RefreshIcon from '@mui/icons-material/Refresh';
import ReplayIcon from '@mui/icons-material/Replay';
import { GetAbdmDataUploadHeaderJSONDetailEP } from '@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";
import { GetUserPermissionEP } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB';
import { IPermissionData, ISegment } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB';
import { useQuery } from '@tanstack/react-query';
import { GetABDMDataUploaderMappingEP } from '@acutech_WEP/Task/ABDM/bdm_abha_data_uploadWEB/bdm_abha_data_uploadWEB';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { startOfDay, subDays } from 'date-fns';
import { Search } from '@mui/icons-material';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import CheckboxRF from '@acutech_lib/CheckboxRF';
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF';
import { ICustomer } from '@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB';
import { GetCustomersEP } from '@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB';
import { deepOrange } from '@mui/material/colors';
ModuleRegistry.registerModules([AllCommunityModule]);

const billtype = [
  {
    "value": "ALL",
    "label": "All"
  },
  {
    "value": "IPD",
    "label": "IPD"
  },
  {
    "value": "OPD",
    "label": "OPD"
  }
];

const statusList: IDataTrasnferStatus[] = [
  {
    label: "Ready To Submit",
    code: "RTS"
  },
  {
    label: "Submitted",
    code: "SUBMITTED"
  },
  {
    label: "Success",
    code: "SUCCESS"
  },
  {
    label: "Failed",
    code: "FAILED"
  }
];
type ActionType = 'SUBMIT' | 'RETRY' | 'REFRESH' | 'NONE';

const getButtonConfigByStatusCode = (code: string) => {
  switch (code) {
    case 'RTS':
      return {
        label: 'Submit',
        icon: <SendIcon />,
        action: 'SUBMIT' as ActionType,
      };
    case 'SUBMITTED':
      return {
        label: 'Refresh',
        icon: <RefreshIcon />,
        action: 'REFRESH' as ActionType,
      };
    case 'FAILED':
      return {
        label: 'Retry',
        icon: <ReplayIcon />,
        action: 'RETRY' as ActionType,
      };
    default:
      return {
        label: '',
        icon: null,
        action: 'NONE' as ActionType,
      };
  }
};
type AbhaFilterType = 'BOTH' | 'LINKED' | 'UNLINKED';
export interface IAAbdmDataDefaultValue {
  ddl_status_code: 'RTS' | 'SUBMITTED' | 'FAILED' | "SUCCESS";
  ddl_abha_filter: AbhaFilterType;
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  tgl_btn_bill_type: string | null;
  chk_only_discharge?: boolean;
  atc_customer: ICustomer | null;
  ref_id?: string;
}


const defaultValue: IAAbdmDataDefaultValue = {
  ddl_status_code: 'RTS',
  ddl_abha_filter: "BOTH",
  dt_from_date: startOfDay(subDays(new Date(), 1)),
  dt_to_date: new Date(),
  tgl_btn_bill_type: 'ALL',
  chk_only_discharge: false,
  atc_customer: null,
  ref_id: uuidv4()
};

interface IProps{
  userPermission: IPermissionData | undefined
}

const Sym_abdm_data_transfer_section = ({userPermission}:IProps) => {
  const gridRefetchRef = React.useRef<() => void>(null);
  const getSelectedDataRef = React.useRef<() => { abdm_data_upload_header_id: number }[]>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const formMethods = useForm<IAAbdmDataDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const abhaFilterWatch = watch('ddl_abha_filter');
  const fromDateWatch = watch("dt_from_date");
  const toDateWatch = watch("dt_to_date");
  const billTypeWatch = watch("tgl_btn_bill_type");
  const onlyDischargeWatch = watch("chk_only_discharge");

  const [searchFilters, setSearchFilters] = React.useState<IAAbdmDataDefaultValue | null>(defaultValue);

  const [isRef, setIstrf] = React.useState(false);

  const statusCodeWatch = watch("ddl_status_code");
  const [refreshKey, setRefreshKey] = React.useState(uuidv4());



  const { data: customerList } = useQuery({
    queryKey: [
      "sym_abdm_data_transfer_section",
      "GetCustomersEP",
      statusCodeWatch,
      fromDateWatch,
      toDateWatch,
      billTypeWatch,
      onlyDischargeWatch
    ],
    enabled: !!fromDateWatch && !!toDateWatch,
    refetchOnWindowFocus: false,
    queryFn: async () => {

      const jsonFilter = {
        abdm_status: statusCodeWatch,
        bill_type: billTypeWatch,
        from_date: fromDateWatch,
        to_date: toDateWatch,
        only_discharge: onlyDischargeWatch ?? false
      };

      const res = await GetCustomersEP(
        0,
        0,
        "",
        "",
        "",
        "ABDM_UPLOADER_CUSTOMER",
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );

      return res?.data;
    }
  });


  console.log('userPermission--', userPermission);

  const getPermission: IAbdmDataLinkTransPermission = React.useMemo(() => {
    // const segment = userPermission?.segment_list?.find((x: ISegment) => x?.segment_code === "tab_abdm_link_transfer");
    return {
      add_allowed:  userPermission?.add_allowed ?? false,
      view_allowed:  userPermission?.view_allowed ?? false,
      update_allowed:  userPermission?.update_allowed ?? false,
      delete_allowed:  userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    }
  }, [userPermission])


  const isExternalFilterPresent = () =>
    abhaFilterWatch && abhaFilterWatch !== 'BOTH';

  const submitOrRetryHandler = async () => {
    const selectedRows = getSelectedDataRef.current?.() ?? [];

    if (selectedRows.length === 0) {
      toast.error("Please select at least one record");
      return;
    }

    const payload: ABDMDataUploaderRequestModel = {
      json_abdm_filter: JSON.stringify(selectedRows),
      flag: "",
      user_id: null,
      session_id: null,
      language_id: null,
      location_id: 3,
      org_id: 1,
      installation_id: 1,
      json_filter: ""
    };

    try {
      setIsLoading(true);
      const res = await GetAbdmDataUploadHeaderJSONDetailEP(payload);
      if (!Array.isArray(res?.data)) {
        showToast("error", "Something went wrong.");
        return;
      }
      handleResponseToast(res.data, selectedRows.length);
    } catch (err) {
      showToast("error", "Something went wrong while submitting data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResponseToast = (responseList: any[], totalSubmitted: number) => {
    const successList = responseList.filter(x => x?.action === "success");
    const errorList = responseList.filter(x => x?.action !== "success");

    const successCount = successList.length;
    const errorCount = errorList.length;

    if (successCount === totalSubmitted) {
      showToast(
        "success",
        `Successfully submitted all ${successCount} record(s).`
      );
      refreshHandler();
      return;
    }
    if (errorCount === totalSubmitted) {
      const errorMsg =
        errorList[0]?.message?.description || "All records failed";
      refreshHandler();
      showToast(
        "error",
        `Submission failed for all ${errorCount} record(s). ${errorMsg}`
      );
      return;
    }
    refreshHandler();
    showToast(
      "warning",
      `You submitted ${totalSubmitted} record(s).
     Success: ${successCount},
     Failed: ${errorCount}`
    );
  };

  const showToast = (
    type: "success" | "error" | "warning",
    message: string
  ) => {
    toast?.[type]?.(message);
  };

  const refreshHandler = () => {
    const currentValues = getValues();

    setSearchFilters({
      ...currentValues,
      ref_id: uuidv4()
    });
    gridRefetchRef.current?.();
  };


  const onActionButtonClick = () => {
    const { action } = getButtonConfigByStatusCode(statusCodeWatch);

    switch (action) {
      case 'SUBMIT':
      case 'RETRY':
        submitOrRetryHandler();
        break;

      case 'REFRESH':
        refreshHandler();
        break;

      default:
        break;
    }
  };


  const buttonConfig = getButtonConfigByStatusCode(statusCodeWatch);

  const onRefetchButtonClick = async () => {
    setIstrf(true)
    try {
      let res = await GetABDMDataUploaderMappingEP("ALL", 5, 1,
      );
      if (res?.action === "success") {
        refreshHandler();
      }
      toast[res.action as "success"](res?.title);

    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setIstrf(false)
    }
  };

  const onSearchClick = handleSubmit((formData) => {
    setSearchFilters({ ...formData, ref_id: uuidv4() });
    gridRefetchRef.current?.();
  });

  const onHeaderCardClick = (statusCode: 'RTS' | 'SUBMITTED' | 'SUCCESS' | 'FAILED') => {

    setValue("ddl_status_code", statusCode, { shouldValidate: true });
    const currentValues = getValues();

    const updatedFilters = {
      ...currentValues,
      ddl_status_code: statusCode,
      ref_id: uuidv4()
    };

    setSearchFilters(updatedFilters);
  };


  return (
    <Stack sx={{ flexDirection: "column", gap: "12px" }}>

      <Grid xs={12}>
        <ActionContainer renderFilters={undefined} renderMain={undefined}>
          <Stack about="actionstack" sx={headerStackFluid1CSS}>
            <FormProvider {...formMethods}>
              <Grid container sx={containerSpacing2CSS} width={'100%'}>
                <Grid xs={12} sm={2.4} md={2} lg={1.3}>
                  <DatePickerRF
                    name="dt_from_date"
                    label="From Date"
                    maxDate={toDateWatch}
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  ></DatePickerRF>
                </Grid>

                <Grid xs={12} sm={2.4} md={2} lg={1.3}>
                  <DatePickerRF
                    name="dt_to_date"
                    label="To Date"
                    minDate={fromDateWatch}
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  ></DatePickerRF>
                </Grid>

                <Grid xs={12} sm={3} md={1.5}
                  sx={{
                    display: "grid",
                    alignItems: 'flex-end'
                  }}
                >
                  <SelectRF
                    name="ddl_status_code"
                    label="Status"
                    size="sm"
                    isRequired={true}
                  >
                    {statusList?.map(
                      (data) => (
                        <Option
                          key={data?.code}
                          value={data.code}
                        >
                          {data.label}
                        </Option>
                      )
                    )}
                  </SelectRF>
                </Grid>

                <Grid xs={12} sm={2} md={1.5}>
                  <ToggleButtonGroupRF
                    name="tgl_btn_bill_type"
                    label={"Bill Type"}
                    isRequired
                    variant={"soft"}
                    color="success"
                    size="sm"
                    togglesx={{
                      display: "flex",
                      flex: "1 1 auto",
                      "& .MuiButton-root": {
                        flexGrow: 1,
                      },

                    }}
                  >
                    {billtype?.map((x) => (
                      <Button key={x.value} value={x.value} size="sm">
                        {x.label}
                      </Button>
                    ))}

                  </ToggleButtonGroupRF>
                </Grid>

                {(billTypeWatch === 'ALL' || billTypeWatch === 'IPD') && (
                  <Grid xs={12} sm={2} md={1.3}
                    sx={{
                      display: "flex",
                      alignItems: 'flex-end'
                    }}
                  >
                    <CheckboxRF
                      name="chk_only_discharge"
                      label="Only Discharge"
                      size="sm"
                    />
                  </Grid>
                )}

                <Grid
                  xs={12}
                  sm={6}
                  md={2.5}
                >
                  <AutoCompleteRF<ICustomer>
                    filterSelectedOptions={true}
                    name="atc_customer"
                    label={'Customer'}
                    apiFn={() => { }}
                    optionList={customerList ?? []}
                    getOptionLabel={(option: ICustomer) =>
                      `${option.customer_name}`
                    }
                    isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                      option.customer_id === value.customer_id
                    }
                    renderOption={(
                      propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                      option: ICustomer
                    ) => {
                      return (
                        <AutocompleteOption
                          {...propss}
                          key={`${option?.customer_id}_${option?.customer_location_id}`}
                        >
                          <ListItemDecorator>
                            <Avatar
                              sx={{
                                bgcolor: deepOrange[500],
                                color: "white",
                                width: 30,
                                height: 30,
                                fontSize: "12px",
                                fontWeight: 400,
                                alignItems: "center",
                              }}
                            >
                              {option?.photo_base64
                                ? null
                                : option?.customer_name?.[0] || "?"}
                            </Avatar>
                          </ListItemDecorator>
                          <ListItemContent
                            sx={{
                              fontSize: "xs",
                              color: "#080807",
                              fontWeight: 500,
                            }}
                          >
                            {option.customer_name}
                            <Typography fontSize={"10px"}>
                              {option.customer_number} {option?.customer_location_name && option?.customer_location_name !== "" && option?.customer_location_name !== "." ? " | " : ""}
                              {option?.customer_location_name}
                            </Typography>
                          </ListItemContent>
                        </AutocompleteOption>
                      );
                    }}
                    defaultValue={null}
                  ></AutoCompleteRF>
                </Grid>

                <Grid xs={12} sm={1.5} md={1.5}
                  sx={{
                    display: "grid",
                    alignItems: 'flex-end',
                    justifyContent: "center",
                    marginTop: { xs: 1, sm: 0 }
                  }}
                >
                  <Button
                    startDecorator={<Search fontSize='small' />}
                    onClick={onSearchClick}
                    loading={isLoading}
                  >
                    Search
                  </Button>
                </Grid>



              </Grid>
            </FormProvider>
          </Stack>
        </ActionContainer>
      </Grid>

      <Grid xs={12}>
        <Grid container sx={containerSpacing1CSS}>

          <Grid xs={12} width={'100%'} >
            <Sym_abdm_data_transfer_header
              onRefetchReady={(fn) => {
                gridRefetchRef.current = fn;
              }}
              refreshKey={refreshKey}
              onCardClick={onHeaderCardClick}
              filters={searchFilters}
            />
          </Grid>
        </Grid>

        <Grid xs={12}>
          <LayoutSet1
            title={"ABDM Data Link"}
            toolbarSx={{
              flexGrow: 1,
            }}
            toolbar={
              <Grid container width={'100%'}
                sx={{
                  ...containerSpacing2CSS,
                  display: "flex",
                  justifyContent: "flex-end",
                  paddingTop: '2px'
                }}
              >

                {/* <Grid xs={6} sm={1.5} md={1.5}
                  sx={{
                    display: "grid",
                    alignItems: 'flex-end',
                  }}
                >
                  <Button
                    fullWidth
                    startDecorator={<RefreshIcon />}
                    onClick={onRefetchButtonClick}
                    loading={isRef}
                    disabled={isLoading}
                  >
                    Refetch
                  </Button>

                </Grid> */}

                <Grid md={0.5} sx={{ display: { xs: 'none', sm: 'inline' } }} >
                  <Divider orientation="vertical" />
                </Grid>

                {getPermission.add_allowed && (
                  <React.Fragment>
                    <Grid sx={{ display: { xs: 'none', sm: 'inline' } }} xs={false} sm={false} md={0.5} />

                    <Grid xs={6} sm={5} md={1}
                      sx={{
                        display: "flex",
                        marginRight: { xs: 0, md: 4 },
                        alignItems: 'flex-end'
                      }}
                    >
                      {buttonConfig.label && (
                        <Button
                          fullWidth
                          color='success'
                          startDecorator={buttonConfig.icon}
                          onClick={onActionButtonClick}
                          disabled={isLoading}
                        >
                          {buttonConfig.label}
                        </Button>
                      )}
                    </Grid>
                  </React.Fragment>
                )}

              </Grid>
            }
          >
            <Sym_abdm_data_transfer_aggrid statusCode={statusCodeWatch} statusList={statusList}
              onRefetchReady={(fn) => {
                gridRefetchRef.current = fn;
              }}
              onSelectionFnReady={(fn) => {
                getSelectedDataRef.current = fn;
              }}
              onFetchingChange={(isFetch) => {
                setIsLoading(isFetch);
              }}
              filters={searchFilters}
            />
          </LayoutSet1>

        </Grid>

      </Grid>
    </Stack>

  )
}

export default React.memo(Sym_abdm_data_transfer_section);