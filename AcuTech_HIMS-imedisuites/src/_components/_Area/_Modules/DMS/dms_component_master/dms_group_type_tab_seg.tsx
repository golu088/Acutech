import * as React from 'react';
import { Grid, AutocompleteOption, Tab, tabClasses, TabList, TabPanel, Tabs, Tooltip, IconButton, Typography, Stack, Option } from '@mui/joy';

import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import AddIcon from "@mui/icons-material/Add";
import { v4 as uuidv4 } from "uuid";
import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import { ITestComponent } from './dms_componet_master_group_list_type_segment';
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF';
import { defaultValue, Itypeheader } from '../dms_test_components_culture_form/IDms_test_components_culture_section';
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
import { IGroupTypeList, IMulTypeData, useComponentMasterSection } from './dms_component_master_store';
import { useQuery } from '@tanstack/react-query';
import { GetMultipleGroupDetails } from '@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB';
import { GetTestComponentEP } from '@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB';
import Dms_component_master_special_instruction_segment from './dms_component_master_special_instruction_segment';
import { IInstructionform } from './Idms_components_master';
import ClickAwayListener from 'react-click-away-listener';
import SelectRF from '@acutech_lib/SelectRF';
import { GetUomEP } from '@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB';
import Dms_components_master_group_type_list_segment from './dms_components_master_group_type_list_segment';
type AdditionalFieldType =
    | "SEQUENCENO"
    | "LINECODE"
    | "SHORTNAME"
    | "DISPLAYNAME"
    | "PRINTNAME"
    | "GENDER"
    | "UOM"
    | "ICONPATH"

interface IProps {
    columns: IGroupTypeFormColumnDetails | undefined,
    tabIndex: number
    test_component_id: number | null | undefined
    segmentColValues: IGroupTypeFormTabs | undefined
    specialInstruction: React.RefObject<IInstructionform>;
}
export const DefaultValue: IGroupTypeList = {
    txt_sequence_no: "1",
    txt_line_code: "",
    txt_display_name: "",
    txt_print_name: "",
    txt_short_name: "",
    txt_item_icon_path: "",
    swt_status: true,
    ddl_uom: "",
}
const Dms_group_type_tab_seg = (
    {
      ref,
      specialInstruction, segmentColValues, tabIndex, columns, test_component_id
      
    }: IProps & {
      ref: React.RefObject<unknown>;
    }
  ) => {
    const groupListRef = React.useRef(null);
    const [editIndex, setEditIndex] = React.useState<number | null>(null);
    const formMethods = useForm<IGroupTypeList>({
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
    const getGroupByIndex = React.useMemo(
        () => componentMasterStore.getGroupTypeData()[tabIndex],
        [componentMasterStore.getGroupTypeData, tabIndex]
    );
    const { data: getMultipleGroupType } = useQuery({
        queryKey: ["getMultipleGroupTypeListDetailsKey", Number(test_component_id)],
        queryFn: async () => {
            return await GetMultipleGroupDetails(Number(test_component_id), true, "MULTIPLE_GROUP");
        },

    });
    const { data: tesComponentData } = useQuery({
        queryKey: ["test_component_group_master_key"],
        queryFn: async () => {
            return await GetTestComponentEP(true);
        },
    });
    console.log("multi...", getMultipleGroupType?.data)
    console.log("setLocationList", getGroupByIndex);
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "SEQUENCENO": {
                    return columns?.txt_sequence_no?.column_visibility &&
                        columns?.txt_sequence_no?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_sequence_no
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_sequence_no?.column_display_name_1,
                                columns?.txt_sequence_no?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "LINECODE": {
                    return columns?.txt_line_code?.column_visibility &&
                        columns?.txt_line_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_line_code
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_line_code?.column_display_name_1,
                                columns?.txt_line_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "SHORTNAME": {
                    return columns?.txt_short_name?.column_visibility &&
                        columns?.txt_short_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_short_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_short_name?.column_display_name_1,
                                columns?.txt_short_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "DISPLAYNAME": {
                    return columns?.txt_print_name?.column_visibility &&
                        columns?.txt_print_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_print_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_print_name?.column_display_name_1,
                                columns?.txt_print_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "LINECODE": {
                    return columns?.txt_line_code?.column_visibility &&
                        columns?.txt_line_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_line_code
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_line_code?.column_display_name_1,
                                columns?.txt_line_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "SHORTNAME": {
                    return columns?.txt_short_name?.column_visibility &&
                        columns?.txt_short_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_short_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_short_name?.column_display_name_1,
                                columns?.txt_short_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "DISPLAYNAME": {
                    return columns?.txt_display_name?.column_visibility &&
                        columns?.txt_display_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_display_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_display_name?.column_display_name_1,
                                columns?.txt_display_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "UOM": {
                    return columns?.ddl_uom?.column_visibility &&
                        columns?.ddl_uom?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_uom
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_uom?.column_display_name_1,
                                columns?.ddl_uom?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "PRINTNAME": {
                    return columns?.txt_print_name?.column_visibility &&
                        columns?.txt_print_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_print_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_print_name?.column_display_name_1,
                                columns?.txt_print_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "ICONPATH": {
                    return columns?.txt_icon_path?.column_visibility &&
                        columns?.txt_icon_path?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_icon_path
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_icon_path?.column_display_name_1,
                                columns?.txt_icon_path?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "GENDER": {
                    return columns?.ddl_gender_codes?.column_visibility &&
                        columns?.ddl_gender_codes?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_gender_codes
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.ddl_gender_codes?.column_display_name_1,
                                columns?.ddl_gender_codes?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

            }
        },
        [columns]
    );
    React.useEffect(() => {
        reset({ ...DefaultValue })
    }, [tabIndex])
    const checkValidation = React.useCallback(async () => {
        await handleSubmit(
            (param: IGroupTypeList) => {
                // AddToList();
            },
            (param: FieldErrors<IGroupTypeList>) => {
                const fieldError = (Object.keys(param)[0] as unknown) as IGroupTypeList;
                const eProperty = (fieldError as unknown) as keyof FieldErrors<
                    IGroupTypeList
                >;
                toast.error(param[eProperty]?.message);
            }
        )();
    }, []);
    const [groupeTypeList, setGroupeTypeList] = React.useState<
        IGroupTypeList[]
    >
        ([
            {
                header_reference_id: "",
                test_component_reference_id: "",
                line_reference_id: "",
                txt_sequence_no: "",
                txt_line_code: "",
                txt_display_name: "",
                txt_print_name: "",
                txt_short_name: "",
                txt_item_icon_path: "",
                swt_status: true,
                ddl_uom: "",
            },
        ]);
    const { data: getUOM } = useQuery({
        queryKey: ["GroupUOMKey"],
        queryFn: async () => {
            return await GetUomEP("Diagnostics Test")
        }
    })

    let UomValue = getUOM?.data as [] ?? []
    const handleEdit = (index: number) => {

        const vData = getGroupByIndex?.group_type_list
        const item = vData && vData[index];
        setFocus("txt_sequence_no")
        reset({
            line_reference_id: item?.line_reference_id,
            swt_status: item?.swt_status,
            txt_sequence_no: item?.txt_sequence_no,
            txt_display_name: item?.txt_display_name,
            txt_line_code: item?.txt_line_code,
            txt_print_name: item?.txt_print_name,
            txt_short_name: item?.txt_short_name,
            txt_item_icon_path: item?.txt_item_icon_path,
            ddl_uom: item?.ddl_uom ?? "",
        })
        setEditIndex(Number(index));
    };
    const [check, setCheck] = React.useState(false);

const AddToList = async () => {
    let isValid = false;

    await handleSubmit(
        (param: IGroupTypeList) => {},
        (param: FieldErrors<IGroupTypeList>) => {
            isValid = true;
            const fieldError = (Object.keys(param)[0] as unknown) as IGroupTypeList;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<IGroupTypeList>;
            toast.error(param[eProperty]?.message);
        }
    )();
    
    if (isValid) {
        return false;
    } else if (!isValid) {
        setCheck(!check);
    }

    if (editIndex === null || editIndex === undefined) {
        const vData = getValues();
        const newRowItem: IGroupTypeList = {
            line_reference_id: uuidv4(),
            txt_sequence_no: vData?.txt_sequence_no,
            txt_line_code: vData?.txt_line_code,
            txt_display_name: vData?.txt_display_name,
            txt_print_name: vData?.txt_print_name,
            txt_short_name: vData?.txt_short_name,
            txt_item_icon_path: vData?.txt_item_icon_path,
            swt_status: vData?.swt_status,
            ddl_uom: vData?.ddl_uom
        };

        if (newRowItem?.txt_sequence_no === undefined || newRowItem?.txt_sequence_no === null || Number(newRowItem?.txt_sequence_no) === 0) {
            toast.error("Sequence number is empty");
            return false;
        }

        const vClubData = getGroupByIndex?.group_type_list;
        if (!vClubData || vClubData.length === 0) {
            componentMasterStore?.addGroupTypeLine(tabIndex, newRowItem);
            setFocus("txt_sequence_no");
            reset({ ...DefaultValue });
            setValue("ddl_uom", "");
            return;
        }

        const isUnique = vClubData.every((item, index) =>
            index === editIndex || Number(item.txt_sequence_no) !== Number(newRowItem.txt_sequence_no)
        );
        const isDisplayName = vClubData.every((item, index) =>
            index === editIndex || item?.txt_display_name !== newRowItem?.txt_display_name
        );
        const isShortName = vClubData.every((item, index) =>
            index === editIndex || item?.txt_short_name !== newRowItem?.txt_short_name
        );

        if (!isUnique) {
            setCheck(check);
            setFocus("txt_sequence_no");
            toast.error("Sequence number is duplicate");
            return;
        }
        if (!isShortName) {
            setCheck(check);
            setFocus("txt_short_name");
            toast.error("Short Name exists already");
            return false;
        }
        if (!isDisplayName) {
            setCheck(check);
            setFocus("txt_display_name");
            toast.error("Display Name exists already");
            return false;
        }

        componentMasterStore?.addGroupTypeLine(tabIndex, newRowItem);
        setFocus("txt_sequence_no");
        reset({ ...DefaultValue });
        setValue("ddl_uom", "");

    } else {
        const vGroup = getValues();
        const updatedGroupType: IGroupTypeList = {
            line_reference_id: vGroup?.line_reference_id,
            txt_sequence_no: vGroup?.txt_sequence_no,
            txt_line_code: vGroup?.txt_line_code,
            txt_display_name: vGroup?.txt_display_name,
            txt_print_name: vGroup?.txt_print_name,
            txt_short_name: vGroup?.txt_short_name,
            txt_item_icon_path: vGroup?.txt_item_icon_path,
            swt_status: vGroup?.swt_status,
            ddl_uom: vGroup?.ddl_uom
        };

        const vData = getGroupByIndex && getGroupByIndex?.group_type_list;
        let filterdata1 = vData?.filter((item, index) => index === editIndex);

        if (Number(updatedGroupType?.txt_sequence_no) !== Number(filterdata1 && filterdata1[0]?.txt_sequence_no)) {
            let filterdata = vData?.filter((item) =>
                Number(item.txt_sequence_no) !== Number(filterdata1 && filterdata1[0]?.txt_sequence_no)
            );

            const isDisplayName = filterdata?.every((item, index) =>
                index === editIndex || item?.txt_display_name !== updatedGroupType?.txt_display_name
            );
            const isShortName = filterdata?.every((item, index) =>
                index === editIndex || String(item?.txt_short_name) !== String(updatedGroupType?.txt_short_name)
            );
            const isUnique = filterdata?.every(
                (item) => Number(item.txt_sequence_no) !== Number(updatedGroupType.txt_sequence_no)
            );
            if (!isUnique) {
                setCheck(check);
                setFocus("txt_sequence_no");
                toast.error("Sequence number is duplicate");
                return;
            }
            if (!isShortName) {
                setCheck(check);
                setFocus("txt_short_name");
                toast.error("Short Name exists already");
                return false;
            }
            if (!isDisplayName) {
                setCheck(check);
                setFocus("txt_display_name");
                toast.error("Display Name exists already");
                return false;
            }
        }

        componentMasterStore?.update_Group_list(Number(tabIndex), updatedGroupType);
        setFocus("txt_sequence_no");
        setEditIndex(null);
        reset({ ...DefaultValue });
    }
};

React.useEffect(() => {
    if (getGroupByIndex?.group_type_list && getGroupByIndex?.group_type_list.length > 0) {
        let maxSequence = Math.max(...getGroupByIndex?.group_type_list?.map(item => Number(item?.txt_sequence_no)));
        if (maxSequence >= 0) {
            reset({
                txt_sequence_no: maxSequence + 1
            });
        }
    }
}, [check, tabIndex]);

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
                                ?.txt_sequence_no?.column_visibility && (
                                    <Grid md={2.6} sm={4} xs={6} order={columns?.txt_sequence_no?.column_sequence_no}>
                                        <InputRF
                                            title={columns?.txt_sequence_no?.column_tool_tip ?? ""}
                                            name="txt_sequence_no"
                                            type="number"
                                            label={
                                                columns?.txt_sequence_no?.column_display_name_1
                                            }
                                            rules={fieldValidations("SEQUENCENO")}
                                            isRequired={
                                                columns?.txt_sequence_no?.column_not_null
                                            }
                                        ></InputRF>
                                    </Grid>
                                )}
                            {columns?.txt_line_code?.column_visibility && (
                                <Grid md={2.1} sm={4} xs={6} order={columns?.txt_line_code?.column_sequence_no}>
                                    <InputRF
                                        title={columns?.txt_line_code?.column_tool_tip ?? ""}
                                        name="txt_line_code"
                                        rules={fieldValidations("LINECODE")}
                                        label={
                                            columns?.txt_line_code
                                                ?.column_display_name_1
                                        }
                                        isRequired={
                                            columns?.txt_line_code?.column_not_null
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_short_name?.column_visibility && (
                                <Grid md={2.6} sm={4} xs={12} order={columns?.txt_short_name?.column_sequence_no}>
                                    <InputRF
                                        title={columns?.txt_short_name?.column_tool_tip ?? ""}
                                        name="txt_short_name"
                                        rules={fieldValidations("SHORTNAME")}
                                        label={
                                            columns?.txt_short_name
                                                ?.column_display_name_1
                                        }
                                        isRequired={
                                            columns?.txt_short_name?.column_not_null
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_display_name?.column_visibility && (
                                <Grid md={4.7} sm={4.7} xs={12} order={columns?.txt_display_name?.column_sequence_no}>
                                    <InputRF
                                        title={columns?.txt_display_name?.column_tool_tip ?? ""}
                                        name="txt_display_name"
                                        label={
                                            columns?.txt_display_name?.column_display_name_1
                                        }
                                        rules={fieldValidations("DISPLAYNAME")}
                                        isRequired={
                                            columns?.txt_display_name?.column_not_null
                                        }
                                        endDecorator={
                                            <SelectRF
                                                name="ddl_uom"
                                                // rules={fieldValidations("UOM")}
                                                isRequired={columns?.ddl_uom?.column_not_null}
                                                title={columns?.ddl_uom?.column_tool_tip}
                                            >
                                                {UomValue?.map((item: {
                                                    uom_id: number,
                                                    uom_code: string,
                                                }) => (
                                                    <Option key={item?.uom_id} value={item?.uom_code}>
                                                        {item?.uom_code}
                                                    </Option>
                                                ))}
                                            </SelectRF>
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_print_name?.column_visibility && (
                                <Grid md={5} sm={5} xs={12} order={columns?.txt_print_name?.column_sequence_no}>
                                    <InputRF
                                        name="txt_print_name"
                                        title={columns?.txt_print_name?.column_tool_tip ?? ""}
                                        label={
                                            columns?.txt_print_name
                                                ?.column_display_name_1
                                        }
                                        rules={fieldValidations("PRINTNAME")}
                                        isRequired={
                                            columns?.txt_print_name?.column_not_null
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_icon_path?.column_visibility && (
                                <Grid md={3} sm={4} xs={12} order={columns?.txt_icon_path?.column_sequence_no}>
                                    <InputRF
                                        title={columns?.txt_icon_path?.column_tool_tip ?? ""}
                                        name="txt_item_icon_path"
                                        label={
                                            columns?.txt_icon_path
                                                ?.column_display_name_1
                                        }
                                        rules={fieldValidations("ICONPATH")}
                                        isRequired={
                                            columns?.txt_icon_path?.column_not_null
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.swt_status?.column_visibility && (
                                <Grid xs={12} md={3} sm={3}
                                    order={columns?.swt_status?.column_sequence_no}
                                >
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

                            {columns?.btn_add?.column_visibility && (
                                <Grid
                                    order={columns?.btn_add?.column_sequence_no}
                                    xs={6}
                                    sm={1}
                                    md={1}
                                    sx={{
                                        display: "flex",
                                        justifyContent: "flex-end",
                                        alignItems: "flex-end",
                                    }}
                                >
                                    <Tooltip title={editIndex !== null ? "Update" : "Add"}>
                                        <IconButton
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

                            {columns?.group_type_list?.column_visibility && getGroupByIndex && getGroupByIndex?.group_type_list && getGroupByIndex?.group_type_list?.length > 0 && (
                                <Grid xs={12} sm={12}
                                    order={columns?.tb_group_type_list?.column_sequence_no}
                                >
                                    <Typography level="body-sm">
                                        {columns?.group_type_list?.column_display_name_1}
                                    </Typography>

                                    <Dms_components_master_group_type_list_segment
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
                            showNormal={columns?.special_instruction ? true : false}
                            showAbnormal={false}
                            testType={"GROUP_TYPE"}
                            tabIndex={tabIndex}                        />
                    </TabPanel>
                )}
            </Tabs>
        </FormProvider>
    )
}
export default React.memo(Dms_group_type_tab_seg);
Dms_group_type_tab_seg.displayName = "Dms_group_type_tab_seg";
