'use client'
import * as React from "react";
import { Button, Grid, Stack } from '@mui/joy';
import { containerSpacing1CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import Hcs_building_floor_list_segment from './hcs_building_floor_list_segment';
import Hcs_building_bed_list_segment from './hcs_building_bed_list_segment';
import Hcs_building_section_list_segment from './hcs_building_section_list_segment';
import Hcs_building_room_list_segment from './hcs_building_room_list_segment';
import Hcs_building_master_list_segment from './hcs_building_master_list_segment';
import { useQuery } from '@tanstack/react-query';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { IBuildingFormTabs } from '../hcs_building_room_bed_setup_form/Ihcs_building_room_bed_setup_section';
import { useBuildingSection } from '../hcs_building_room_bed_setup_form/hcs_building_room_bed_setup_section_store';
import { GetBuildingFloorListEP, InsertUpdateBuildingRoomBedEP } from "@acutech_WEP_MASTER/HCS/hcs_buildingsWEB/hcs_buildingsWEB";
import ActionContainer from "../../../../_Containers/ActionContainer";
import ButtonContainer, { buttonCodes } from "../../../../_Containers/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { FormProvider, useForm } from "react-hook-form";
import Loader1 from "../../../../../_Layouts/Loader1";
import ReplayIcon from '@mui/icons-material/Replay';

const Hcs_building_room_bed_setup_section = () => {
    const [buildingIndex, setBuildingIndex] = React.useState<number>(0)
    console.log("mBuildingName", buildingIndex);
    const roomRef = React.useRef(null)
    const formMethods = useForm({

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

    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4()
    });


    const buildingSectionStore = useBuildingSection();

    const buildingDetails = buildingSectionStore.getBuildingDetails()
    const floorDetails = buildingSectionStore.getFloorDetails()
    const sectionDetails = buildingSectionStore.getSectionDetails()
    const roomDetails = buildingSectionStore.getRoomDetails()
    const bedDetails = buildingSectionStore.getBedDetails()

    const vbed = Array.isArray(bedDetails) ? bedDetails.map((x) => {
        const atc_default_admission_charge_id = x.atc_default_admission_charge_id?.item_id
        const atc_default_bed_charge_id = x.atc_default_bed_charge_id?.item_id
        const atc_default_consultation_charge_id = x.atc_default_consultation_charge_id?.item_id
        const atc_default_nursing_charge_id = x.atc_default_nursing_charge_id?.item_id

        return {
            ...x,
            atc_default_admission_charge_id,
            atc_default_bed_charge_id,
            atc_default_consultation_charge_id,
            atc_default_nursing_charge_id
        };
    }) : [];


    console.log("vbed", vbed)
    const handleOnBuildingSave = async () => {
        const jsonObj = {
            "flag": "BUILDINGS",
            "json_buildings": JSON.stringify(buildingDetails),
            "json_floors": "",
            "json_floor_section": "",
            "json_rooms": "",
            "json_beds": "",
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 1,
            "org_id": 5,
            "json_filter": ""
        }
        console.log('jsonData', jsonObj);
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateBuildingRoomBedEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))
            if (res.action === "success") {
                await buildingFloorListRefetch()
            }

        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    }

    const handleOnFloorSave = async () => {
        const jsonObj = {
            "flag": "FLOORS",
            "json_buildings": "[]",
            "json_floors": JSON.stringify(floorDetails),
            "json_floor_section": "[]",
            "json_rooms": "[]",
            "json_beds": "[]",
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 1,
            "org_id": 5,
            "json_filter": ""
        }
        console.log('jsonDataSave', jsonObj.json_floors);
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateBuildingRoomBedEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))
            if (res.action === "success") {
                await buildingFloorListRefetch()
            }
        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    }

    const handleOnFloorSectionSave = async () => {
        const jsonObj = {
            "flag": "FLOOR_SECTIONS",
            "json_buildings": "[]",
            "json_floors": "[]",
            "json_floor_section": JSON.stringify(sectionDetails),
            "json_rooms": "[]",
            "json_beds": "[]",
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 1,
            "org_id": 5,
            "json_filter": ""
        }
        console.log('jsonData', jsonObj.json_floor_section);
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateBuildingRoomBedEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))
            if (res.action === "success") {
                await buildingFloorListRefetch()
            }
        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    }

    const handleOnRoomSave = async (roomListRefetch?: () => Promise<void>) => {
        const jsonObj = {
            "flag": "ROOMS",
            "json_buildings": "[]",
            "json_floors": "[]",
            "json_floor_section": "[]",
            "json_rooms": JSON.stringify(roomDetails),
            "json_beds": "[]",
            // "web_page_url": "HCS/hcs_building_room_bed_setup",
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 1,
            "org_id": 5,
            "json_filter": ""
        }
        console.log('jsonData', jsonObj.json_rooms);
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateBuildingRoomBedEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))
            if (res.action === "success" && roomListRefetch) {
                await roomListRefetch()
            }
        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    }

    const handleOnBedSave = async (bedListRefetch?: () => Promise<void>) => {
        console.log("BUILDINGDETAILSDATA", vbed);
        const jsonObj = {
            "flag": "BEDS",
            "json_buildings": "[]",
            "json_floors": "[]",
            "json_floor_section": "[]",
            "json_rooms": "[]",
            "json_beds": JSON.stringify(vbed),
            // "web_page_url": "HCS/hcs_building_room_bed_setup",
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 1,
            "org_id": 5,
            "json_filter": ""
        }
        console.log('jsonData', jsonObj.json_beds);
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateBuildingRoomBedEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))
            if (res.action === "success" && bedListRefetch) {
                await bedListRefetch()
            }
        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    }
    const handleOnSave = async () => {

        const jsonObj = {
            "flag": "All",
            "json_buildings": JSON.stringify(buildingDetails),
            "json_floors": JSON.stringify(floorDetails),
            "json_floor_section": JSON.stringify(sectionDetails),
            "json_rooms": JSON.stringify(roomDetails),
            "json_beds": JSON.stringify(bedDetails),
            // "web_page_url": "HCS/hcs_building_room_bed_setup",
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 1,
            "org_id": 5,
            "json_filter": ""
        }
        console.log('jsonData', jsonObj);
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateBuildingRoomBedEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))

        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    }
    const {
        isLoading: isFormLoading,
        isFetching: isFormFetching,
        isRefetching: isFormRefetching,
        error: formError,
        data: formData,
        isError: isFormError,
        refetch,
    } = useQuery({
        queryKey: ["BuildingFormKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("hcs_building_room_bed_setup_form");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });

    const segmentColValues: IBuildingFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IBuildingFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_building_master"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_building_master"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IBuildingFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IBuildingFormTabs;
        }

    }, [formData]);
    // console.log('formDataBuilding', formData);

    const {
        isLoading: isListLoading,
        error: listError,
        data: listData,
        isFetching: isListdetailsFetching,
        isError: isListError,
    } = useQuery({
        queryKey: ["BuildingListKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("hcs_building_room_bed_setup_list");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });

    const buildingListsegmentColValues: IBuildingFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IBuildingFormTabs = {};

        if (!isListError && (listData)) {

            for (const [key, value] of Object.entries(listData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_building_list"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_building_list"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IBuildingFormTabs,
                column_form_rule_id: listData?.column_form_rule_id as Number,
                form_name: listData?.form_name as string,
                display_name: listData?.display_name as string
            } as IBuildingFormTabs;
        }

    }, [listData]);

    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {

        if (flag === "SAVE") {
            handleOnSave();
        } else if (flag === "NEW") {
            buildingSectionStore?.clearStoreAll();
            buildingFloorListRefetch()
            setBuildingIndex(1)
        }

    };


    const { data: buildingFloorList, refetch: buildingFloorListRefetch } = useQuery({
        queryKey: ['buildingFloorListKey'],
        queryFn: async () => {
            return await GetBuildingFloorListEP(true)
        },
    })
    console.log("buildingFloorList", buildingFloorList?.data);


    React.useEffect(() => {
        const myEffectFun = async () => {
            if (buildingFloorList?.data) {

                buildingSectionStore.setBulkBuildingFloorSectionDetails(buildingFloorList?.data)

            }
        }
        myEffectFun();
    }, [buildingFloorList?.data]);

    const mBuildingName = React.useMemo(() => {
        const buildingName = buildingFloorList?.data.map((x: { txt_building_name: string }) => (
            x.txt_building_name
        ))
        return buildingName
    }, [buildingFloorList?.data])



    const handleOnSelectBuilding = React.useCallback((pBuildingRow: number) => {
        setBuildingIndex(pBuildingRow)
    }, [buildingIndex]);

    const [floorIndex, setFloorIndex] = React.useState<number>(0)
    const handleOnSelectFloor = React.useCallback((pFloorRow: number) => {
        setFloorIndex(pFloorRow)
    }, [floorIndex]);
    const [sectionIndex, setSectionIndex] = React.useState<number>(0)
    const handleOnSelectSection = React.useCallback((pSectionRow: number) => {
        setSectionIndex(pSectionRow)
    }, [sectionIndex]);
    const [roomIndex, setRoomIndex] = React.useState<number>(0)
    const handleOnSelectRoom = React.useCallback((pRoomRow: number) => {
        setRoomIndex(pRoomRow)
    }, [roomIndex]);

    const buildingIdCount = buildingDetails.filter(detail => Number(detail?.building_id) > 0).length;
    console.log("buildingIdCount", buildingIdCount);

    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }
    return (
        <FormProvider {...formMethods}>
            {isFormError ? (
                <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
                    setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
                }}>Reload</Button>
            ) : (
                <Stack sx={{ flexDirection: "row", gap: '12px' }}>
                    <Stack sx={{ flexDirection: "column", gap: '12px' }}>
                        {buildingIdCount === 0 && (
                            <ActionContainer renderFilters={undefined} renderMain={undefined}>
                                <Stack about="actionstack" sx={headerStackFluid1CSS}>

                                    <ButtonContainer P_ButtonSet={{ isSaveVisible: true, }}
                                        handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}>
                                    </ButtonContainer>
                                </Stack>
                            </ActionContainer>
                        )}
                        <Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing1CSS }}>
                            {buildingListsegmentColValues?.tab_building_list?.tab_visibility && (
                                <Grid xs={12}  >
                                    <Hcs_building_master_list_segment
                                        handleOnBuildingSave={handleOnBuildingSave}
                                        buildingIndex={buildingIndex}
                                        floorIndex={floorIndex}
                                        handleOnSelectBuilding={handleOnSelectBuilding}
                                        tab_building_list={buildingListsegmentColValues?.tab_building_list}
                                        tab_building_master={segmentColValues?.tab_building_master}></Hcs_building_master_list_segment>
                                </Grid>
                            )}

                            {buildingListsegmentColValues?.tab_floor_list?.tab_visibility && (
                                <Grid xs={12}>
                                    <Hcs_building_floor_list_segment
                                        handleOnFloorSave={handleOnFloorSave}
                                        handleOnSelectBuilding={handleOnSelectBuilding}
                                        handleOnSelectFloor={handleOnSelectFloor}
                                        buildingIndex={buildingIndex}
                                        floorIndex={floorIndex}
                                        tab_floor_list={buildingListsegmentColValues?.tab_floor_list}
                                        tab_floor_master={segmentColValues?.tab_floor_master}></Hcs_building_floor_list_segment>
                                </Grid>
                            )}
                            {buildingListsegmentColValues?.tab_section_list?.tab_visibility && (
                                <Grid xs={12} >
                                    <Hcs_building_section_list_segment
                                        handleOnSelectFloor={handleOnSelectFloor}
                                        handleOnFloorSectionSave={handleOnFloorSectionSave}
                                        buildingIndex={buildingIndex}
                                        handleOnSelectSection={handleOnSelectSection}
                                        floorIndex={floorIndex}
                                        sectionIndex={sectionIndex}
                                        tab_section_list={buildingListsegmentColValues?.tab_section_list}
                                        tab_section_master={segmentColValues?.tab_section_master}></Hcs_building_section_list_segment>

                                </Grid>
                            )}
                            {buildingListsegmentColValues?.tab_room_list?.tab_visibility && (
                                <Grid xs={12}>
                                    <Hcs_building_room_list_segment
                                        ref={roomRef}
                                        handleOnRoomSave={handleOnRoomSave}
                                        handleOnSelectRoom={handleOnSelectRoom}
                                        sectionIndex={sectionIndex}
                                        buildingIndex={buildingIndex}
                                        roomIndex={roomIndex}
                                        floorIndex={floorIndex}
                                        tab_room_list={buildingListsegmentColValues?.tab_room_list}
                                        tab_room_master={segmentColValues?.tab_room_master}
                                        mBuildingName={mBuildingName}></Hcs_building_room_list_segment>

                                </Grid>
                            )}
                            {buildingListsegmentColValues?.tab_bed_list?.tab_visibility && (
                                <Grid xs={12} >
                                    <Hcs_building_bed_list_segment
                                        handleOnBedSave={handleOnBedSave}
                                        buildingIndex={buildingIndex}
                                        floorIndex={floorIndex}
                                        sectionIndex={sectionIndex}
                                        roomIndex={roomIndex}
                                        tab_bed_list={buildingListsegmentColValues?.tab_bed_list}
                                        tab_bed_master={segmentColValues?.tab_bed_master}></Hcs_building_bed_list_segment>
                                </Grid>
                            )}
                        </Grid>

                    </Stack>

                </Stack>
            )}

        </FormProvider >

    )
}
export default React.memo(Hcs_building_room_bed_setup_section);

Hcs_building_room_bed_setup_section.displayName = 'Hcs_building_room_bed_setup_section';

