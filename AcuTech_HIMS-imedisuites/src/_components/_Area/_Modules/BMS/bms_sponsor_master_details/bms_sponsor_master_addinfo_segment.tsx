"use client"
import * as React from 'react';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { Tab, TabList, TabPanel, Tabs, tabClasses } from '@mui/joy';
import BMS_sponsor_master_addinfo_tab_description from './bms_sponsor_master_addinfo_tab_description';
import { useForm } from 'react-hook-form';
import BMS_sponsor_master_addinfo_tab_reference from './bms_sponsor_master_addinfo_tab_reference';
import BMS_sponsor_master_addinfo_tab_commodity from './bms_sponsor_master_addinfo_tab_commodity';
import BMS_sponsor_master_addinfo_tab_agreement from './bms_sponsor_master_addinfo_tab_agreement';
import BMS_sponsor_master_addinfo_tab_aurthority from './bms_sponsor_master_addinfo_tab_aurthority';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import InfoIcon from '@mui/icons-material/Info';
import { useMediaQuery } from '@mui/material';

export type IData = {
    isValidated?: boolean;
    data?: JSON;
}
export type ISponsorMasterAddinfoDescriptionRef = {
    getData(): IData;
    clearAll(): boolean;
}
export type ISponsorMasterAddinfoReferenceRef = {
    getData(): IData;
    clearAll(): boolean;
}
export type ISponsorMasterAddinfoCommodityRef = {
    getData(): IData;
    clearAll(): boolean;
}
export type ISponsorMasterAddinfoAggrementRef = {
    getData(): IData;
    clearAll(): boolean;
}
export type ISponsorMasterAddinfoAurthorityRef = {
    getData(): IData;
    clearAll(): boolean;
}
const defaultValue: ISponsorMasterDetailsDefault = {
    ddl_authorized_signatory_salutation_id: null,
    txt_authorized_signatory_name: '',
    txt_contact_no: {
        type: "PHONE",
        value: '',
        dialingCode: ''
    },
    txt_email: '',
    txt_description: '',
    img_bulding_logo_image: '',
    txt_sponsor_reference_number: '',
    txt_original_system_reference_number: '',
    txt_addinfo_url: '',
    atc_commodity: [],

}
const BMS_sponsor_master_addinfo_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const SponsorMasterAddinfoDescriptionRef = React.useRef<ISponsorMasterAddinfoDescriptionRef>(null);
    const SponsorMasterAddinfoReferenceRef = React.useRef<ISponsorMasterAddinfoReferenceRef>(null);
    const SponsorMasterAddinfoCommodityRef = React.useRef<ISponsorMasterAddinfoCommodityRef>(null);
    const SponsorMasterAddinfoAggrementRef = React.useRef<ISponsorMasterAddinfoAggrementRef>(null);
    const SponsorMasterAddinfoAurthorityRef = React.useRef<ISponsorMasterAddinfoAurthorityRef>(null);
    const tab_sponsor_aditional_info = props?.tab_sponsor_aditional_info;
    const tab_sponsor_addinfo_description = props?.tab_sponsor_addinfo_description;
    const tab_sponsor_addinfo_reference = props?.tab_sponsor_addinfo_reference;
    const tab_sponsor_addinfo_commodity = props?.tab_sponsor_addinfo_commodity;
    const tab_sponsor_addinfo_aggrement = props?.tab_sponsor_addinfo_aggrement;
    const tab_sponsor_addinfo_aurthority = props?.tab_sponsor_addinfo_aurthority;
    const VSponsorData = props?.SponsorAddData;

    const isXs = useMediaQuery("(max-width:600px)");
    const isSmallDevice = React.useMemo(() => {
        return isXs

    }, [isXs])
    const [selectedLocationChildTabProperty, setSelectedLocationChildTabProperty] = React.useState({
        tab_index: 0,
    });
    const formMethods = useForm<ISponsorMasterDetailsDefault>({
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

        formState: { isValid: fromIsValid },
    } = formMethods;
    const prevSelectedChildTab = React.useRef({ selectedInd: 0, selectedTabName: "tab_description" });

    const mdescription = React.useMemo(() => {
        if (VSponsorData && VSponsorData) {
            const vAddinfo = VSponsorData;
            return {
                txt_description: VSponsorData?.txt_description ?? '',
                img_bulding_logo_image: VSponsorData?.img_bulding_logo_image ?? '',
            }
        }
    }, [VSponsorData?.txt_description])
    const mreference = React.useMemo(() => {
        if (VSponsorData && VSponsorData) {
            const vAddinfo = VSponsorData;
            return {
                txt_sponsor_reference_number: VSponsorData.txt_sponsor_reference_number ?? '',
                txt_original_system_reference_number: VSponsorData.txt_original_system_reference_number ?? '',
                txt_addinfo_url: VSponsorData.txt_addinfo_url ?? '',
            }
        }
    }, [VSponsorData?.txt_sponsor_reference_number, VSponsorData?.txt_original_system_reference_number, VSponsorData?.txt_addinfo_url])
    const mcommodity = React.useMemo(() => {
        if (VSponsorData && VSponsorData) {
            const vAddinfo = VSponsorData;
            return {
                atc_commodity: VSponsorData.atc_commodity ?? [],
            }
        }
    }, [VSponsorData?.atc_commodity])
    const maggre = React.useMemo(() => {
        if (VSponsorData && VSponsorData) {
            const vAddinfo = VSponsorData;

            return {
                json_bms_agreement: VSponsorData?.json_bms_agreement ?? []
            }
        }
    }, [VSponsorData?.json_bms_agreement])

    const mauthority = React.useMemo(() => {
        if (VSponsorData && VSponsorData) {
            const vAddinfo = VSponsorData;
            return {
                ddl_authorized_signatory_salutation_id: VSponsorData.ddl_authorized_signatory_salutation_id ?? null,
                txt_authorized_signatory_name: VSponsorData.txt_authorized_signatory_name ?? '',
                txt_contact_no: VSponsorData.txt_contact_no ??
                {
                    type: "PHONE",
                    value: '',
                    dialingCode: ''
                },
                txt_email: VSponsorData.txt_email ?? '',
            }
        }
    }, [VSponsorData?.ddl_authorized_signatory_salutation_id, VSponsorData?.txt_authorized_signatory_name,
    VSponsorData?.txt_contact_no, VSponsorData?.txt_email
    ])
    console.log("maggre", mauthority);

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            debugger;
            const cAddinfoDescription = await SponsorMasterAddinfoDescriptionRef.current?.getData();
            const cAddInfoReference = SponsorMasterAddinfoReferenceRef.current?.getData();
            const cAddInfoAuthority = SponsorMasterAddinfoAurthorityRef.current?.getData();
            const cAddInfoCommodity = SponsorMasterAddinfoCommodityRef.current?.getData();
            const cAddInfoAggrement = SponsorMasterAddinfoAggrementRef.current?.getData();
            const vAddInfoData1 = await Promise.all([
                cAddinfoDescription, cAddInfoReference, cAddInfoAuthority, cAddInfoCommodity, cAddInfoAggrement
            ]);
            return vAddInfoData1;

        },
        clearAll: async () => {
            reset({ ...defaultValue });
            SponsorMasterAddinfoDescriptionRef.current?.clearAll();
            SponsorMasterAddinfoReferenceRef.current?.clearAll();
            SponsorMasterAddinfoCommodityRef.current?.clearAll();
            SponsorMasterAddinfoAggrementRef.current?.clearAll();
            SponsorMasterAddinfoAurthorityRef.current?.clearAll();
        }

    }), []);
    const handleOnTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        let prevSelectedTab = prevSelectedChildTab.current ?? { selectedInd: 0, selectedTabName: "tab_description" }
        const param = { isValidated: false }
        if (prevSelectedTab.selectedTabName === 'tab_description') {
            if (SponsorMasterAddinfoDescriptionRef.current) {
                const discriptionData = await SponsorMasterAddinfoDescriptionRef.current.getData();
                if (discriptionData && discriptionData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;
                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }

        else if (prevSelectedTab.selectedTabName === 'tab_reference') {
            if (SponsorMasterAddinfoReferenceRef.current) {
                const referenceData = await SponsorMasterAddinfoReferenceRef.current.getData();
                if (referenceData && referenceData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }

        else if (prevSelectedTab.selectedTabName === 'tab_commodity') {
            if (SponsorMasterAddinfoCommodityRef.current) {
                const commodityData = await SponsorMasterAddinfoCommodityRef.current.getData();
                if (commodityData && commodityData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }

        else if (prevSelectedTab.selectedTabName === 'tab_agreement') {
            if (SponsorMasterAddinfoAggrementRef.current) {
                const agreementData = await SponsorMasterAddinfoAggrementRef.current.getData();
                if (agreementData && agreementData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }

        else if (prevSelectedTab.selectedTabName === 'tab_aurthority') {
            if (SponsorMasterAddinfoAurthorityRef.current) {
                const aurthoData = await SponsorMasterAddinfoAurthorityRef.current.getData();
                if (aurthoData && aurthoData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }
        else {
            param.isValidated = true;

        }
        if (param.isValidated) {
            if (event && 'name' in (event.target as HTMLInputElement | HTMLSelectElement)) {
                prevSelectedChildTab.current = { selectedInd: Number(newValue), selectedTabName: (event.target as HTMLInputElement | HTMLSelectElement).name }
            } else {
                prevSelectedChildTab.current = prevSelectedTab;
            }
        }

        return param


    }, [SponsorMasterAddinfoDescriptionRef, SponsorMasterAddinfoReferenceRef, SponsorMasterAddinfoCommodityRef,
        SponsorMasterAddinfoAggrementRef, SponsorMasterAddinfoAurthorityRef])
    return (
        <LayoutSet2
            widgetIcon={<InfoIcon sx={{ color: '#007475' }}></InfoIcon>}
            title={tab_sponsor_aditional_info?.tab_display_name_1}
            subtitle={tab_sponsor_aditional_info?.tab_display_name_2}>

            <Tabs
                onChange={handleOnTabChange}
                variant="outlined"
                aria-label="Pricing plan"
                orientation={isSmallDevice ? "vertical" : "horizontal"}
                value={selectedLocationChildTabProperty.tab_index}
                sx={{
                    // width: 343,
                    borderRadius: 'lg',
                    boxShadow: 'sm',
                    overflow: 'auto',
                }}
            >
                <TabList
                    disableUnderline
                    tabFlex={1}
                    sx={{
                        [`& .${tabClasses.root}`]: {
                            fontSize: 'sm',
                            fontWeight: 'lg',
                            [`&[aria-selected="true"]`]: {
                                color: 'primary.500',
                                bgcolor: 'background.surface',
                            },
                            [`&.${tabClasses.focusVisible}`]: {
                                outlineOffset: '-4px',
                            },
                        },
                    }}>
                    <Tab name="tab_description" disableIndicator variant="soft" sx={{ borderRadius: "0px", flexGrow: 1 }}>
                        {tab_sponsor_addinfo_description?.tab_display_name_1}
                    </Tab>

                    <Tab name="tab_reference" disableIndicator variant="soft" sx={{ borderRadius: "0px", flexGrow: 1 }}>
                        {tab_sponsor_addinfo_reference?.tab_display_name_1}
                    </Tab>
                    <Tab name="tab_commodity" disableIndicator variant="soft" sx={{ borderRadius: "0px", flexGrow: 1 }}>
                        {tab_sponsor_addinfo_commodity?.tab_display_name_1}
                    </Tab>
                    <Tab name="tab_agreement" disableIndicator variant="soft" sx={{ borderRadius: "0px", flexGrow: 1 }}>
                        {tab_sponsor_addinfo_aggrement?.tab_display_name_1}
                    </Tab>
                    <Tab name="tab_aurthority" disableIndicator variant="soft" sx={{ borderRadius: "0px", flexGrow: 1 }}>
                        {tab_sponsor_addinfo_aurthority?.tab_display_name_1}
                    </Tab>
                </TabList>

                {tab_sponsor_addinfo_description?.tab_visibility && (
                    <TabPanel keepMounted value={0} data-test-id="tab_description" >
                        <BMS_sponsor_master_addinfo_tab_description
                            handleOnTabChange={handleOnTabChange}
                            mdescription={mdescription}
                            tab_sponsor_addinfo_description={tab_sponsor_addinfo_description}
                            ref={SponsorMasterAddinfoDescriptionRef} ></BMS_sponsor_master_addinfo_tab_description>
                    </TabPanel>
                )}

                {tab_sponsor_addinfo_reference?.tab_visibility && (
                    <TabPanel keepMounted value={1} data-test-id="tab_reference" >
                        <BMS_sponsor_master_addinfo_tab_reference
                            handleOnTabChange={handleOnTabChange}
                            mreference={mreference}
                            tab_sponsor_addinfo_reference={tab_sponsor_addinfo_reference}
                            ref={SponsorMasterAddinfoReferenceRef}></BMS_sponsor_master_addinfo_tab_reference>
                    </TabPanel>
                )}

                {tab_sponsor_addinfo_commodity?.tab_visibility && (
                    <TabPanel keepMounted value={2} data-test-id="tab_commodity" >
                        <BMS_sponsor_master_addinfo_tab_commodity
                            handleOnTabChange={handleOnTabChange}
                            mcommodity={mcommodity}
                            tab_sponsor_addinfo_commodity={tab_sponsor_addinfo_commodity}
                            ref={SponsorMasterAddinfoCommodityRef}></BMS_sponsor_master_addinfo_tab_commodity>
                    </TabPanel>
                )}
                {tab_sponsor_addinfo_aggrement?.tab_visibility && (
                    <TabPanel keepMounted value={3} data-test-id="tab_agreement" >
                        <BMS_sponsor_master_addinfo_tab_agreement
                            handleOnTabChange={handleOnTabChange}
                            maggre={maggre}
                            tab_sponsor_addinfo_aggrement={tab_sponsor_addinfo_aggrement}
                            ref={SponsorMasterAddinfoAggrementRef}></BMS_sponsor_master_addinfo_tab_agreement>
                    </TabPanel>
                )}

                {tab_sponsor_addinfo_aurthority?.tab_visibility && (
                    <TabPanel keepMounted value={4} data-test-id="tab_aurthority" >
                        <BMS_sponsor_master_addinfo_tab_aurthority
                            handleOnTabChange={handleOnTabChange}
                            mauthority={mauthority}
                            tab_sponsor_addinfo_aurthority={tab_sponsor_addinfo_aurthority}
                            ref={SponsorMasterAddinfoAurthorityRef} ></BMS_sponsor_master_addinfo_tab_aurthority>
                    </TabPanel>
                )}
            </Tabs>
        </LayoutSet2>

    )
}
export default React.memo(BMS_sponsor_master_addinfo_segment);
BMS_sponsor_master_addinfo_segment.displayName = "BMS_sponsor_master_addinfo_segment"
