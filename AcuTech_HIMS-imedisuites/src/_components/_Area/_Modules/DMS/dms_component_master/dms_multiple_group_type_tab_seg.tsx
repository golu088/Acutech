import * as React from 'react';
import { Grid, AutocompleteOption, Tab, tabClasses, TabList, TabPanel, Tabs, Tooltip, IconButton, Typography, Stack } from '@mui/joy';

import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import AddIcon from "@mui/icons-material/Add";
import { v4 as uuidv4 } from "uuid";
import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import { DefaultValue, IGroupList, IGroupListType, ITestComponent } from './dms_componet_master_group_list_type_segment';
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF';
import { Itypeheader } from '../dms_test_components_culture_form/IDms_test_components_culture_section';
import { IGroupTypeFormColumnDetails, IGroupTypeFormTabs } from './IGroup_type';
import InputRF from '@acutech_lib/InputRF';
import { ApiBaseAddress } from '../../../../../_app_config/acutech_system_config';
import { vGlobalAPIPath } from '@acutech_WEP/Base/baseEndPoints';
import SwitchRF from '@acutech_lib/SwitchRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import UpdateIcon from "@mui/icons-material/Update";
import * as allVs from "@acutech_utils/validationSchema";
import Dms_componet_master_group_list_type_list_segment from './dms_componet_master_group_list_type_list_segment';
import { toast } from 'react-toastify';
import { IMulTypeData, useComponentMasterSection } from './dms_component_master_store';
import { useQuery } from '@tanstack/react-query';
import { GetMultipleGroupDetails } from '@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB';
import { GetTestComponentEP } from '@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB';
import Dms_component_master_special_instruction_segment from './dms_component_master_special_instruction_segment';
import { IInstructionform } from './Idms_components_master';
import ClickAwayListener from 'react-click-away-listener';
type AdditionalFieldType =
    | "SEQUENCENO"
    | "TESTCOMPONENT"
    | "METHOLOGY"
    | "DISPLAYNAME";
interface IProps {
    columns: IGroupTypeFormColumnDetails | undefined,
    tabIndex: number
    test_component_id: number | null | undefined
    segmentColValues: IGroupTypeFormTabs | undefined
    specialInstruction: React.RefObject<IInstructionform>;
}
const Dms_multiple_group_type_tab_seg = (
    {
        ref,
        specialInstruction,
        segmentColValues,
        tabIndex,
        columns,
        test_component_id
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const groupListRef = React.useRef(null);
    const [editIndex, setEditIndex] = React.useState<number | null>(null);
    const formMethods = useForm<IGroupList>({
        defaultValues: DefaultValue,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        setFocus,
    } = formMethods;
    const componentMasterStore = useComponentMasterSection();
    const getMultipleGroupByIndex = React.useMemo(
        () => componentMasterStore.getMultipleGroupTypeData()[tabIndex],
        [componentMasterStore.getMultipleGroupTypeData]
    );
    const { data: getMultipleGroupType } = useQuery({
        queryKey: ["getMultipleGroupTypeListDetailsKey", Number(test_component_id)],
        queryFn: async () => {
            return await GetMultipleGroupDetails(Number(test_component_id), true, "MULTIPLE_GROUP");
        },

        // enabled:reference_type==="GROUP_TYPE"?true:false
    });
    const { data: tesComponentData } = useQuery({
        queryKey: ["test_component_group_master_key"],
        queryFn: async () => {
            return await GetTestComponentEP(true);
        },
    });
    console.log("multi...", getMultipleGroupType?.data)
    React.useEffect(() => {
        reset({ ...DefaultValue })
    }, [tabIndex])
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "SEQUENCENO": {
                    return columns?.txt_sequence_no_list?.column_visibility &&
                        columns?.txt_sequence_no_list?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_sequence_no_list
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_sequence_no_list?.column_display_name_1,
                                columns?.txt_sequence_no_list?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "DISPLAYNAME": {
                    return columns?.txt_test_display_name?.column_visibility &&
                        columns?.txt_test_display_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_test_display_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_test_display_name?.column_display_name_1,
                                columns?.txt_test_display_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "METHOLOGY": {
                    return columns?.txt_test_methology_name?.column_visibility &&
                        columns?.txt_test_methology_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_test_methology_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_test_methology_name?.column_display_name_1,
                                columns?.txt_test_methology_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "TESTCOMPONENT": {
                    return columns?.atc_test_component?.column_visibility &&
                        columns?.atc_test_component?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.atc_test_component
                                    ?.column_validation_schema_name as "vsCheckAutoComplete"
                            ](
                                columns?.atc_test_component?.column_display_name_1,
                                columns?.atc_test_component?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

            }
        },
        [columns]
    );

    const [groupeTypeList, setGroupeTypeList] = React.useState<
        IGroupListType[]
    >
        ([
            {
                line_reference_id: uuidv4(),
                // header_reference_id: "",
                // group_type_header_id: 0,
                test_component_reference_id: "",
                txt_sequence_no_list: 1,
                txt_test_display_name: "RBC",
                txt_test_methodology_name: "methology Name",
                atc_test_component_id: null,
                swt_status: true,
                header_reference_id: ''
            },
        ]);

    const handleEdit = (index: number) => {
        const vData = getMultipleGroupByIndex?.multiple_group_type
        const item = vData && vData[index];
        let atc_test_component = tesComponentData?.data?.find(
            (x: ITestComponent) =>
                x?.test_component_id === Number(item?.atc_test_component_id)
        );
        setFocus("txt_sequence_no_list")
        reset({
            line_reference_id: item?.line_reference_id,
            swt_status: item?.swt_status,
            txt_sequence_no_list: item?.txt_sequence_no_list,
            txt_test_display_name: item?.txt_test_display_name,
            atc_test_component: atc_test_component,
            txt_test_methology_name: item?.txt_test_methodology_name,
        });
        setValue("atc_test_component", atc_test_component);
        setEditIndex(Number(index));

    };
    const [check, setCheck] = React.useState(false)
    const AddToList = async () => {

        let isValid = false;
        await handleSubmit(
            (param: IGroupList) => { },
            (param: FieldErrors<IGroupList>) => {
                isValid = true;
                const fieldError = (Object.keys(
                    param
                )[0] as unknown) as IGroupList;
                const eProperty = (fieldError as unknown) as keyof FieldErrors<
                    IGroupList
                >;
                toast.error(param[eProperty]?.message);
            }
        )();
        if (isValid) {
            return false;
        }
        if (!isValid) {
            // setCheck(!check)
        }
        let atc_test_component = getValues("atc_test_component");

        if (editIndex === null || editIndex === undefined) {
            const vData = getValues()
            const newRowItem: IMulTypeData = {
                line_reference_id: uuidv4(),
                test_component_reference_id: "",
                txt_sequence_no_list: vData?.txt_sequence_no_list ?? null,
                atc_test_component_id: Number(atc_test_component?.test_component_id) > 0 ? Number(atc_test_component?.test_component_id) : null,
                swt_status: Boolean(vData?.swt_status),
                txt_test_display_name: vData?.txt_test_display_name ?? "",
                txt_test_methodology_name: vData?.txt_test_methology_name ?? "",
                header_reference_id: '',
                group_type_header_id: 0,
            };
            if (newRowItem?.txt_sequence_no_list === undefined || newRowItem?.txt_sequence_no_list === null || Number(newRowItem?.txt_sequence_no_list) === 0
            ) { toast.error("sequence no empty"); return false; }
            const vClubData = getMultipleGroupByIndex?.multiple_group_type
            const isUnique = vClubData && vClubData.every((item, index) =>
                index === editIndex ||
                Number(item.txt_sequence_no_list) !== Number(newRowItem.txt_sequence_no_list)
            );
            const isDisplayName = vClubData && vClubData.every((item, index) =>
                index === editIndex ||
                item.txt_test_display_name as string !== newRowItem.txt_test_display_name as string
            );
            const isTestComponent = vClubData && vClubData.every((item, index) =>
                index === editIndex ||
                item.atc_test_component_id as number !== newRowItem.atc_test_component_id as number
            );

            if (!isUnique) {
                setFocus("txt_sequence_no_list")
                toast.error("Sequence number is duplicate");
                return;
            }
            if (isDisplayName === false) {
                setFocus("txt_test_display_name")
                toast.error("Display Name exists already");

                return;
            }
            if (isTestComponent === false) {
                setFocus("atc_test_component")
                toast.error("Test Component Name exists already");
                return;
            }
            if (isDisplayName && isUnique) {
                componentMasterStore?.addMultipleGroupTypeLine(tabIndex, newRowItem)

                reset({ ...DefaultValue })
                setCheck(!check)
            }

        }
        if (editIndex !== null) {
            const vData = getValues();
            const updatedMultipleGroup: IMulTypeData = {
                line_reference_id: vData?.line_reference_id,
                test_component_reference_id: "",
                txt_sequence_no_list: vData?.txt_sequence_no_list ?? null,
                atc_test_component_id: Number(atc_test_component?.test_component_id) > 0 ? Number(atc_test_component?.test_component_id) : null,
                swt_status: Boolean(vData?.swt_status),
                txt_test_display_name: (vData?.txt_test_display_name) ?? "",
                txt_test_methodology_name: (vData?.txt_test_methology_name) ?? "",
                header_reference_id: '',
                group_type_header_id: 0,
            };
            const vMultipleGroup = getMultipleGroupByIndex?.multiple_group_type
            let filterdata1 = vMultipleGroup && vMultipleGroup?.filter(
                (item, index) => index === editIndex
            );

            if (filterdata1 &&
                Number(updatedMultipleGroup?.txt_sequence_no_list) !== Number(filterdata1[0]?.txt_sequence_no_list)
            ) {
                let filterdata = vMultipleGroup && vMultipleGroup.filter((item) => {
                    if (filterdata1) {
                        return Number(item.txt_sequence_no_list) !== Number(filterdata1[0]?.txt_sequence_no_list)
                    }
                }

                );

                const isUnique = filterdata && filterdata.every(
                    (item) => Number(item.txt_sequence_no_list) !== Number(updatedMultipleGroup.txt_sequence_no_list)
                );
                const isDisplayName = filterdata && filterdata.every(
                    (item) => (item.txt_test_display_name) !== (updatedMultipleGroup.txt_test_display_name)
                );
                if (!isUnique) {
                    toast.error("Sequence number is duplicate");
                    return;
                }
                if (isDisplayName === false) {
                    toast.error("Display Name is duplicate");
                    return;
                }
                if (isDisplayName && isUnique) {

                }
            }
            setCheck(!check)
            componentMasterStore?.update_multipleGroup_list(Number(tabIndex), updatedMultipleGroup)
            setEditIndex(null);
            setFocus("txt_sequence_no_list")
            reset({ ...DefaultValue })
            setValue("swt_status", true)
        }
    };

    React.useImperativeHandle(
        ref,
        () => ({

            getData: async () => {
                let param = groupeTypeList;

                return { param };
            },

        }),
        [groupeTypeList]
    );
    React.useEffect(() => {
        if (getMultipleGroupByIndex?.multiple_group_type) {
            let maxSequence = Math.max(...getMultipleGroupByIndex?.multiple_group_type?.map(item => Number(item.txt_sequence_no_list)));
            if (maxSequence >= 0) {
                reset({ txt_sequence_no_list: maxSequence + 1, swt_status: true })
            }
        }
    }, [check, tabIndex])

    return (
        <FormProvider {...formMethods}>
            <Tabs

                variant="outlined"
                aria-label="Pricing plan"
                defaultValue={0}
                sx={{
                    width: "100%",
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
                    {columns?.entry_panel?.column_visibility && (
                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                            {columns?.entry_panel?.column_display_name_1}
                        </Tab>
                    )}

                    {columns?.special_instruction?.column_visibility && (
                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                            {columns?.special_instruction?.column_display_name_1}
                        </Tab>
                    )}
                </TabList>
                {columns?.entry_panel?.column_visibility && (
                    <TabPanel value={0}>
                        <Grid
                            container
                            sx={{
                                ...containerSpacing1CSS,
                            }}
                        >
                            {columns
                                ?.txt_sequence_no_list?.column_visibility && (
                                    <Grid md={4} sm={4} xs={6}>
                                        <InputRF
                                            name="txt_sequence_no_list"
                                            type="number"
                                            label={
                                                columns?.txt_sequence_no_list?.column_display_name_1
                                            }
                                            rules={fieldValidations("SEQUENCENO")}
                                            isRequired={
                                                columns?.txt_sequence_no_list?.column_not_null
                                            }
                                        ></InputRF>
                                    </Grid>
                                )}
                            {columns?.txt_test_display_name?.column_visibility && (
                                <Grid md={4} sm={4} xs={6}>
                                    <InputRF
                                        name="txt_test_display_name"
                                        label={
                                            columns?.txt_test_display_name
                                                ?.column_display_name_1
                                        }
                                        rules={fieldValidations("DISPLAYNAME")}
                                        isRequired={
                                            columns?.txt_test_display_name?.column_not_null
                                        }
                                    ></InputRF>
                                </Grid>
                            )}

                            {columns?.txt_test_methology_name?.column_visibility && (
                                <Grid md={4} sm={4} xs={12}>
                                    <InputRF
                                        name="txt_test_methology_name"
                                        rules={fieldValidations("METHOLOGY")}
                                        label={
                                            columns?.txt_test_methology_name
                                                ?.column_display_name_1
                                        }
                                        isRequired={
                                            columns?.txt_test_methology_name?.column_not_null
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.atc_test_component?.column_visibility && (
                                <Grid md={7.2} sm={7.2} xs={12}>
                                    <AutoCompleteRF<Itypeheader>
                                        rules={fieldValidations("TESTCOMPONENT")}
                                        isRequired={
                                            columns?.atc_test_component?.column_not_null
                                        }
                                        filterSelectedOptions={true}
                                        name="atc_test_component"
                                        label={
                                            columns?.atc_test_component?.column_display_name_1
                                        }
                                        optionList={[]}
                                        apiFn={() => {
                                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/DMS/dms_test_components/GetTestComponent?status=${"true"}`;
                                        }}
                                        getOptionLabel={(option: Itypeheader) =>
                                            `${option.test_component_print_name}`
                                        }
                                        isOptionEqualToValue={(
                                            option: Itypeheader,
                                            value: Itypeheader
                                        ) =>
                                            option.test_component_code ===
                                            value.test_component_code
                                        }
                                        renderOption={(
                                            propss: Omit<
                                                React.HTMLAttributes<HTMLLIElement>,
                                                "color"
                                            >,
                                            option: Itypeheader
                                        ) => (
                                            <AutocompleteOption
                                                {...propss}
                                                key={option.test_component_id}
                                            >
                                                {option.test_component_code}
                                            </AutocompleteOption>
                                        )}
                                        defaultValue={null}
                                    ></AutoCompleteRF>
                                </Grid>
                            )}

                            {columns?.swt_status?.column_visibility && (
                                <Grid xs={6} md={3.4} sm={3.4}>
                                    <Stack
                                        direction={"column"}
                                        sx={{
                                            display: "flex",
                                        }}
                                    >
                                        <FormLabelAT>
                                            {columns?.swt_status?.column_display_name_1}
                                        </FormLabelAT>
                                        <SwitchRF
                                            sx={{ display: "flex", alignSelf: "start" }}
                                            size="sm"
                                            name="swt_status"
                                            startDecorator={
                                                columns?.swt_status?.column_display_name_2
                                            }
                                            endDecorator={
                                                columns?.swt_status?.column_display_name_3
                                            }
                                        ></SwitchRF>
                                    </Stack>
                                </Grid>
                            )}

                            {columns?.edit_update?.column_visibility && (
                                <Grid
                                    xs={6}
                                    sm={1.4}
                                    md={1.4}
                                    sx={{
                                        display: "flex",
                                        justifyContent: "flex-end",
                                        alignItems: "flex-end",
                                    }}
                                >
                                    <Tooltip title={editIndex !== null ? "Update" : "Add"}>
                                        <IconButton
                                            // onClick={checkValidation}
                                            onClick={() => AddToList()}
                                            size="sm"
                                            variant="solid"
                                            color="primary"
                                        >
                                            {editIndex !== null ? (
                                                <UpdateIcon fontSize="small" />
                                            ) : (
                                                <AddIcon fontSize="small" />
                                            )}
                                        </IconButton>
                                    </Tooltip>
                                </Grid>
                            )}

                            {columns?.group_type_list?.column_visibility && getMultipleGroupByIndex && getMultipleGroupByIndex?.multiple_group_type && getMultipleGroupByIndex?.multiple_group_type?.length > 0 && (
                                <Grid xs={12} sm={12}>
                                    <Typography level="body-sm">
                                        {columns?.group_type_list?.column_display_name_1}
                                    </Typography>

                                    <Dms_componet_master_group_list_type_list_segment
                                        editIndex={editIndex}
                                        tabIndex={tabIndex}
                                        test_component_id={test_component_id}
                                        ref={groupListRef}
                                        segmentColValues={segmentColValues}
                                        groupeType={groupeTypeList}
                                        onEdit={handleEdit}
                                    />
                                </Grid>
                            )}
                        </Grid>
                    </TabPanel>
                )}

                {columns?.special_instruction?.column_visibility && (
                    <TabPanel value={1}>
                        <Dms_component_master_special_instruction_segment
                            // multipleGroupSpecialIns={multipleGroupSpecialIns}
                            // ref={specialInstruction}
                            showNormal={columns?.special_instruction ? true : false}
                            showAbnormal={false}
                            testType={"MULITPLE_GROUP_TYPE"}
                            tabIndex={tabIndex}
                        />
                    </TabPanel>
                )}
            </Tabs>
        </FormProvider>
    )
}
export default React.memo(Dms_multiple_group_type_tab_seg);
Dms_multiple_group_type_tab_seg.displayName = "Dms_multiple_group_type_tab_seg";
