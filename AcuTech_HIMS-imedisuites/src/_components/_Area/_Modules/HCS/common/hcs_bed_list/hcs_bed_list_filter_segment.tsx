/*
 * @Author: Pradum Kumar 
 * @Date: 2024-05-13 15:30:10 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-14 16:30:31
 */

'use client';
import { Box, Button, Grid, IconButton, Option, Stack } from '@mui/joy';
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
import { IBedList, IBedListFormTabDetails } from './ihcs_bed_list';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { IBuilding } from '@acutech_WEP_MASTER/HCS/hcs_buildingsWEB/Ihcs_buildingsWEB';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import TimePickerRF from '@acutech_lib/TimePickerRF';
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { LayoutBorderRemove } from '@acutech_appearance/customStyle';
import { toast } from 'react-toastify';
import { iconSize_15px } from '@acutech_appearance/iconSize';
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

const Hcs_bed_list_filter_segment = ({ handleOnData, tab_filter_details }: Iprops) => {
    const [loadingButton, setLoadingButton] = React.useState("");
    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",
        // defaultValues: defaultValue,
        defaultValues: {
            ...defaultValue,
            dt_date_availability: new Date(),
            dt_time_availability: new Date(),
        }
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
            const jsonFilter = { "Flag": 'ASSISIGNABLE_PATIENT_FACILITY', }
            return await GetFacilitiesEP(true, JSON.stringify(jsonFilter));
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
        try {
            setLoadingButton("search");
            const vValue = getValues();
            if (vValue?.dt_date_availability === null && vValue.dt_time_availability === null) {
                toast.error("Availability Date & Time Can't be blank")
            } else {
                await bedlistrefetch();
            }
        } finally {
            setLoadingButton("");
        }
    };
    const handleOnClear = async () => {
        try {
            setLoadingButton("clear");
            reset({ ...defaultValue })
            await bedlistrefetch();
        } finally {
            setLoadingButton("");
        }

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
        // let avaliabitytime = FormatDateTIME(vValues?.dt_date_availability)
        let avaliabitytime = combineDateTime(vValues?.dt_date_availability, vValues?.dt_time_availability);
        // let avaliabitytime = vValues?.dt_date_availability && vValues?.dt_time_availability
        //     ? format(
        //         set(new Date(vValues?.dt_date_availability), {
        //             hours: new Date(vValues?.dt_time_availability).getHours(),
        //             minutes: new Date(vValues?.dt_time_availability).getMinutes(),
        //             seconds: new Date(vValues?.dt_time_availability).getSeconds(),
        //         }),
        //         "yyyy-MM-dd HH:mm:ss"
        //     )
        //     : null;
        // console.log("setFilterData112", avaliabitytime);

        if (handleOnData) {
            handleOnData(BedList?.data, Boolean(isbedlistLoading || isbedlistFetching), avaliabitytime)
        }
    }, [BedList?.data])


    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet2 title={"Filter"}
                    sx={{ ...LayoutBorderRemove }}
                    showDivider={false}
                    toolbar={
                        <>
                            {columns?.lbl_availability_at?.column_visibility && (
                                // <Grid xs={12} sm={6} md={10}   >
                                <Stack about="accordionToolbarContainer" direction={'row'} sx={{ columnGap: 0.1 }} >
                                    <Grid xs={12} sm={4} md={4} sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", }}>
                                        <FormLabelAT>{columns?.lbl_availability_at?.column_display_name_1}</FormLabelAT>
                                    </Grid>
                                    {columns?.dt_date_availability?.column_visibility && (
                                        <Grid xs={12} sm={4} md={4}>
                                            <DatePickerRF name="dt_date_availability" ></DatePickerRF></Grid>
                                    )}
                                    {columns?.dt_time_availability?.column_visibility && (
                                        <Grid xs={12} sm={4} md={4}>
                                            <TimePickerRF name="dt_time_availability"></TimePickerRF></Grid>
                                    )}
                                </Stack>
                                // </Grid>
                            )}
                        </>
                    }
                // showDivider={false}
                // sx={{ border: 'none', boxShadow: "none", padding: 0, margin: 0 }}
                >

                    <Grid container spacing={1}>
                        {columns?.ddl_facility_type?.column_visibility && (
                            <Grid xs={12} sm={6} md={2}>
                                <SelectRF
                                    label={columns?.ddl_facility_type?.column_display_name_1}
                                    name="ddl_facility_type">
                                    <Option value={''}>--Select--</Option>
                                    {facilitiesData?.data?.map(
                                        (item: { facility_code: string, facility_name: string }, index: number) => (
                                            <Option key={item.facility_code} value={item.facility_code}>
                                                {item.facility_name}
                                            </Option>
                                        )
                                    )}
                                </SelectRF>
                            </Grid>)}
                        {columns?.ddl_floor?.column_visibility && (
                            <Grid xs={12} sm={6} md={2}>
                                <SelectRF
                                    label={columns?.ddl_floor?.column_display_name_1}
                                    name="ddl_floor">
                                    <Option value={null}>--Select--</Option>
                                    {Vfloorlist?.map(
                                        (item: {
                                            floor_id: number, txt_floor_name
                                            : string
                                        }, index: number) => (
                                            <Option key={item.floor_id} value={item.floor_id}>
                                                {item.txt_floor_name
                                                }
                                            </Option>
                                        )
                                    )}
                                </SelectRF>
                            </Grid>)}
                        {columns?.txt_search_key?.column_visibility && (
                            <Grid xs={12} sm={6} md={2}>
                                <InputRF label={columns?.txt_search_key?.column_display_name_1} name='txt_search_key'></InputRF>

                            </Grid>)}
                        {columns?.is_show_available_only?.column_visibility && (
                            <Grid xs={12} sm={6} md={3}
                                sx={{
                                    display: 'flex',
                                }}
                            >
                                <SwitchRF
                                    sx={{
                                        alignSelf: 'end',
                                    }}

                                    name='is_show_available_only'
                                    startDecorator={
                                        <FormLabelAT sx={{
                                            fontSize: '12px',
                                            marginTop: '3px'
                                        }}>{columns?.is_show_available_only?.column_display_name_1}</FormLabelAT>
                                    } endDecorator={""} ></SwitchRF>
                            </Grid>)}
                        {/* {columns?.lbl_availability_at?.column_visibility && (
                            <Grid xs={12} sm={6} md={10}   >
                                <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                    <FormLabelAT>{columns?.lbl_availability_at?.column_display_name_1}:</FormLabelAT>
                                    {columns?.dt_date_availability?.column_visibility && (

                                        <DatePickerRF name="dt_date_availability"></DatePickerRF>
                                    )}
                                    {columns?.dt_time_availability?.column_visibility && (
                                        <TimePickerRF name="dt_time_availability"></TimePickerRF>
                                    )}
                                </Stack>
                            </Grid>)} */}
                        {/* <Grid xs={12} sm={6} md={0.7}
                            sx={{
                                display: 'flex',
                            }}
                        >
                            <CircularProgress
                                sx={{
                                    alignSelf: 'end'
                                }}
                                size='sm'></CircularProgress>
                        </Grid> */}
                        {columns?.btn_search?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={6}
                                md={2.7}
                                sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    justifyContent: { xs: "center", sm: "left" },
                                }}
                            >
                                <Box
                                    sx={{
                                        alignSelf: "self-end",
                                        display: "flex",

                                    }}
                                    gap={0.5}

                                >
                                    <Button
                                        // sx={{ padding: '5px 10px' }}
                                        size='sm'
                                        loading={loadingButton === "search"}
                                        startDecorator={<SearchIcon sx={{ ...iconSize_15px }} />}
                                        onClick={() => {
                                            handleOnSearchClick();
                                        }}
                                    >
                                        {columns?.btn_search?.column_display_name_1}
                                    </Button>
                                    <IconButton
                                        // sx={{ padding: "5px 10px", height: "28px" }}
                                        variant="soft"
                                        color="danger"
                                        title="Clear"
                                        loading={loadingButton === "clear"}
                                        onClick={() => { handleOnClear() }}
                                        size="sm"
                                    >
                                        <ClearAllIcon />
                                    </IconButton>
                                </Box>
                            </Grid>
                        )}


                    </Grid>

                </LayoutSet2>
            </FormProvider>
        </React.Fragment>


    );
};

export default React.memo(Hcs_bed_list_filter_segment);
Hcs_bed_list_filter_segment.displayName = 'Hcs_bed_list_filter_segment';