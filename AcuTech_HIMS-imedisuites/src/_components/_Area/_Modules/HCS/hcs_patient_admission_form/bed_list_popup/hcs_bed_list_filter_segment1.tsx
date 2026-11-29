'use client';
import { Button, Grid, IconButton, Option, Typography } from '@mui/joy';
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { useQuery } from '@tanstack/react-query';
import { GetFacilitiesEP } from '@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB';
import { GetBuildingFloorListEP } from '@acutech_WEP_MASTER/HCS/hcs_buildingsWEB/hcs_buildingsWEB';
import { GetPatientBedListEP } from '@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { IBuilding } from '@acutech_WEP_MASTER/HCS/hcs_buildingsWEB/Ihcs_buildingsWEB';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import TimePickerRF from '@acutech_lib/TimePickerRF';
import { toast } from 'react-toastify';
import { IBedList, IBedListFormTabDetails } from './ihcs_bed_list1';
import { combineDateTime, FormatDateTIME } from '@acutech_utils/appConstants';


interface IDefaultValue {
    ddl_facility_type: string,
    ddl_floor: null | number,
    txt_search_key: string,
    is_show_available_only: boolean
    dt_date_availability: Date | null;
    dt_time_availability: Date | null;

}

const defaultValue: IDefaultValue = {
    ddl_facility_type: "",
    ddl_floor: null,
    txt_search_key: '',
    is_show_available_only: false,
    dt_date_availability: new Date(),
    dt_time_availability: new Date(),


};
interface Iprops {
    handleOnData?: (bedlist: IBedList[], loading: boolean, time: Date | string | null) => void
    tab_filter_details?: IBedListFormTabDetails
}

const Hcs_bed_list_filter_segment1 = ({ handleOnData, tab_filter_details }: Iprops) => {

    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",
        defaultValues: defaultValue,
    });
    const columns = tab_filter_details?.columns

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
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
    const {
        data: floorList,
        refetch: refetchfloorList,
        isFetching: isfloorListFetching,
        isLoading: isfloorListLoading,
    } = useQuery({
        queryKey: ["floorListKey"],
        queryFn: async () => {
            return await GetBuildingFloorListEP(true);
        },
    });
    const {
        isLoading: isbedlistLoading,
        error: bedlistError,
        data: BedList,
        isFetching: isbedlistFetching,
        refetch: bedlistrefetch,

    } = useQuery({
        queryKey: ["GetBedList"],

        queryFn: async () => {
            const vValues = getValues();
            const jsonFilter = {
                "floor_id": vValues.ddl_floor,
                "available": vValues.is_show_available_only === true ? 1 : 0,
                "facility_code": vValues.ddl_facility_type,
                "dt_date_availability": FormatDateTIME(vValues.dt_date_availability),
                "dt_time_availability": FormatDateTIME(vValues?.dt_time_availability)
            }
            return await GetPatientBedListEP(vValues.txt_search_key, '', true, 5, 1, JSON.stringify(jsonFilter));
        },
    });
    const handleOnSearchClick = async () => {
        const vValue = getValues();
        if (vValue?.dt_date_availability === null && vValue.dt_time_availability === null) {
            toast.error("Availability Date & Time Can't be blank")
        } else {
            await bedlistrefetch();
        }
    };
    const handleOnClear = async () => {
        reset({ ...defaultValue })
        await bedlistrefetch();

    }
    const Vfloorlist = React.useMemo(() => {
        if (floorList?.data) {
            const data = floorList?.data.map((x: IBuilding) => {
                return x.floor_list
            })
            return data[0];
        }
    }, [floorList])

    React.useEffect(() => {
        const vValues = getValues();
        let avaliabitytime = combineDateTime(vValues?.dt_date_availability, vValues?.dt_time_availability);
        if (handleOnData) {
            handleOnData(BedList?.data, Boolean(isbedlistLoading || isbedlistFetching), avaliabitytime)
        }
    }, [BedList?.data])


    return (
        <FormProvider {...formMethods}>
            <Grid container spacing={0.2} >
                {columns?.ddl_facility_type?.column_visibility && (
                    <Grid xs={6} sm={6} md={2.5}>
                        <SelectRF
                            label={null}
                            name="ddl_facility_type"
                            startDecorator={<Typography level="body-sm">{columns?.ddl_facility_type?.column_display_name_1}</Typography>}
                        >
                            <Option value={""}>--Select All--</Option>
                            {facilitiesData?.data?.map((item: { facility_code: string, facility_name: string }, index: number) => (
                                <Option key={item.facility_code} value={item.facility_code}>
                                    {item.facility_name}
                                </Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.ddl_floor?.column_visibility && (
                    <Grid xs={6} sm={6} md={1.3}>
                        <SelectRF
                            label={null}
                            name="ddl_floor"
                            startDecorator={<Typography level="body-sm">{columns?.ddl_floor?.column_display_name_1}</Typography>}
                        >
                            <Option value={null}>--Select All--</Option>
                            {Vfloorlist?.map((item: { floor_id: number, txt_floor_name: string }) => (
                                <Option key={item.floor_id} value={item.floor_id}>
                                    {item.txt_floor_name}
                                </Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}

                {columns?.txt_search_key?.column_visibility && (
                    <Grid xs={6} sm={6} md={1}>
                        <InputRF
                            label={null}
                            name="txt_search_key"
                            placeholder={columns?.txt_search_key?.column_display_name_1}
                        // startDecorator={<Typography level="body-sm">{columns?.txt_search_key?.column_display_name_1}</Typography>}
                        />
                    </Grid>
                )}

                {columns?.is_show_available_only?.column_visibility && (
                    <Grid xs={6} sm={6} md={1.5}>
                        <SwitchRF
                            name="is_show_available_only"
                            startDecorator={
                                <FormLabelAT sx={{ fontSize: "12px", marginTop: "3px" }}>
                                    {columns?.is_show_available_only?.column_display_name_1}
                                </FormLabelAT>
                            }
                            endDecorator={""}
                        />
                    </Grid>
                )}
                {columns?.lbl_availability_at?.column_visibility && (
                    <Grid sx={{ display: "flex", alignItems: "center" }} xs={12} sm={6} md={3.7}>
                        <FormLabelAT>{columns?.lbl_availability_at?.column_display_name_1}</FormLabelAT>
                        {columns?.dt_date_availability?.column_visibility && (
                            <Grid sx={{ width: 130 }}>
                                <DatePickerRF name="dt_date_availability"
                                // formControlSx={{
                                //     "& .MuiInput-root": {
                                //         width: "100%",
                                //     },
                                //     "& .MuiSvgIcon-root": {
                                //         width: "16px",
                                //     },
                                //     "& .MuiInput-endDecorator": {
                                //         width: "18px",
                                //     },
                                //     "& .MuiInputAdornment-root": {
                                //         marginLeft: "0px",
                                //     },
                                // }} 
                                /></Grid>
                        )}
                        {columns?.dt_time_availability?.column_visibility && (
                            <Grid sx={{ width: 100 }}>
                                <TimePickerRF name="dt_time_availability" format={"HH:mm"}
                                // formControlSx={{
                                //     "& .MuiInput-root": {
                                //         width: "100%",
                                //     },
                                //     "& .MuiSvgIcon-root": {
                                //         width: "16px",
                                //     },
                                //     "& .MuiInput-endDecorator": {
                                //         width: "18px",
                                //     },
                                //     "& .MuiInputAdornment-root": {
                                //         marginLeft: "0px",
                                //     },
                                // }}
                                /></Grid>
                        )}
                    </Grid>
                )}
                {columns?.btn_search?.column_visibility && (
                    <Grid sx={{ display: "flex", alignItems: "center", gap: 0.5 }} xs={12} sm={6} md={2}>
                        <Button
                            size="sm"
                            loading={isbedlistFetching}
                            startDecorator={<SearchIcon style={{ fontSize: 15 }} />}
                            onClick={handleOnSearchClick}
                        >
                            {"Search"}
                        </Button>
                        <IconButton
                            variant="soft"
                            color="danger"
                            title="Clear"
                            loading={isbedlistLoading}
                            onClick={handleOnClear}
                            size="sm"
                        >
                            <ClearAllIcon />
                        </IconButton>
                    </Grid>
                )}
            </Grid>

        </FormProvider>



    );
};

export default React.memo(Hcs_bed_list_filter_segment1);
Hcs_bed_list_filter_segment1.displayName = 'Hcs_bed_list_filter_segment1';