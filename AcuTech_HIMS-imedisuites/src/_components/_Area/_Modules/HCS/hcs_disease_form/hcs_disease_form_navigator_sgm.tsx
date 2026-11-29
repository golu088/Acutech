import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { AV_FadeInOut } from '@acutech_utils/AnimationVariant';
import { Avatar, Box, Button, Chip, Grid, IconButton, List, ListDivider, ListItem, ListItemButton, ListItemContent, ListItemDecorator, ListItemProps, Option, Stack, Typography } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { Components, Virtuoso } from 'react-virtuoso';
import { useRouter } from 'next/navigation';
import { GetDiseaseListEP } from '@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB';
import { deepOrange } from '@mui/material/colors';
import AvatarAT from '@acutech_lib/AvatarAT/AvatarAT';

type MUIComponentsListProps = {
    style?: React.CSSProperties;
    children: React.ReactNode;
};
type MUIComponentsItemProps = {
    children?: React.ReactNode;
} & ListItemProps;
const MUIComponentsList = (
    {
        ref: listRef,
        style,
        children
    }: MUIComponentsListProps & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {
    return (
        <List size="sm" style={{ padding: 0, ...style, margin: 0, '--ListItemDecorator-size': '56px' } as React.CSSProperties} component="div" ref={listRef}>
            {children}
        </List>
    )
};

MUIComponentsList.displayName = 'MUIComponentsList';
const MUIComponents = {
    List: MUIComponentsList,

    Item: ({ children, ...props }: MUIComponentsItemProps) => {
        return (

            <React.Fragment>


                <ListItem component="div" {...props} style={{ margin: 0 }}>


                    {children}


                </ListItem>
                <ListDivider inset={'gutter'} />
            </React.Fragment>
        )
    },

    // Group: ({ children, style, ...props }) => {
    //     return (
    //         <ListSubheader
    //             component="div"
    //             {...props}
    //             style={{
    //                 ...style,
    //                 backgroundColor: 'var(--ifm-color-content-inverse)',
    //                 margin: 0,
    //             }}
    //         >
    //             {children}
    //         </ListSubheader>
    //     )
    // },
} as Components;

type IonHandleItemClick = {
    selectNav: number | null | undefined;
    onHandleItemClick: (pDiseaseID: number, index: number | null) => void
}
const Hcs_disease_form_navigator_sgm = (
    {
        ref,
        ...props
    }: IonHandleItemClick & {
        ref: React.RefObject<unknown>;
    }
) => {
    const onHandleItemClick = props?.onHandleItemClick
    const selectNav = props?.selectNav
    console.log("selectNav", selectNav);

    const router = useRouter();
    const formMethods = useForm({
        mode: "onBlur",
        // defaultValues: defaultValue,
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

    const [segmentProperties, setSegmentProperty] = React.useState({
        navFlag: "LOADED",
        navLabel: "Searching..",
        forceKey: +new Date()

    });

    const {
        isLoading: isDiseaseListLoading,
        error: diseaseListError,
        data: diseaseList,
        isFetching: isDiseaseListFetching,
        isError: isDiseaseListError,
        isRefetching: isDiseaseListRefetching,
        refetch: refetchdiseaseList
    } = useQuery({
        queryKey: ['diseaseListKey'],
        queryFn: async () => {
            const vValues = getValues();
            // console.log('vValues', vValues);
            return await GetDiseaseListEP(vValues.txt_search_key, true, 5, 1)
        },
    })

    console.log("diseaseList", diseaseList);

    // const { data: diseaseList } = useQuery({
    //     queryKey: ['DiseaseListKey'],
    //     queryFn: async () => {
    //         return await GetDiseaseListEP('diseaseList', true, 5, 1)
    //     },
    // });
    // console.log("diseaseList", diseaseList?.data?.disease_id);

    const handleOnSearchClick = () => {
        refetchdiseaseList();
    }

    React.useEffect(() => {
        if (isDiseaseListLoading || isDiseaseListFetching) {
            setSegmentProperty((prev) => ({ ...prev, navLabel: "Loading...", navFlag: "LOAD", forceKey: +new Date() }));
        } else if (isDiseaseListError === true) {
            setSegmentProperty((prev) => ({ ...prev, navLabel: `Something Went Wrong`, navFlag: "ERROR", forceKey: +new Date() }));
        }
        else if (isDiseaseListFetching === false) {
            setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${diseaseList.data ? diseaseList.data.length : 0}`, navFlag: "LOADED", forceKey: +new Date() }));
        }
        // setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${diseaseList.data ? diseaseList.data.length : 0}`, navFlag: "LOADED" }));
    }, [isDiseaseListLoading, isDiseaseListFetching, diseaseList]);

    const handleOnEdit = React.useCallback((data: { disease_id: number }, index: number) => {
        router.push(
            `/HCS/hcs_disease_form?disease_id=${data.disease_id}`
        );
        if (onHandleItemClick) {
            onHandleItemClick(data.disease_id, index)
        }
    }, []);
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return refetchdiseaseList();
            },
        }),
        [refetchdiseaseList]
    )
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
                <Box sx={{ borderRadius: 'sm', background: "#d0ecf4", px: .5, py: .45 }} about="Nav Header">
                    <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <Typography level='title-sm' color="primary">Navigator</Typography>
                        <AnimatePresence mode='wait'>
                            <Typography component={motion.p}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                level='title-sm'
                                key={segmentProperties.forceKey}
                                variants={AV_FadeInOut}
                                color={segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"}
                            >
                                {segmentProperties.navLabel} </Typography>
                        </AnimatePresence>
                    </Stack>
                    <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
                    <Grid container sx={containerSpacing2CSS}>
                        <Grid sm={12}>
                            <InputRF name="txt_search_key" label="Search Key"
                                endDecorator={
                                    <SelectRF name="ddl_status">
                                        <Option value={1}>Active</Option>
                                        <Option value={0}>Inactive</Option>
                                    </SelectRF>
                                }
                            >
                            </InputRF>
                        </Grid>
                        <Grid sm={12}>
                            <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                <Button onClick={handleOnSearchClick} loading={isDiseaseListFetching} variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>Search</Button>
                                <IconButton variant='soft' color="danger" >

                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>

                    </Grid>

                </Box>

                <Virtuoso
                    className='scrollbox'
                    data={diseaseList?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1, }}

                    itemContent={(index) => {
                        const disease = diseaseList.data[index]
                        return (
                            <React.Fragment>
                                <ListItemButton onClick={() => handleOnEdit(disease, index)}
                                    style={{
                                        backgroundColor: selectNav === index ? '#DDE7EE' : 'inherit', // Change background color if row is selected
                                    }}>
                                    <ListItemDecorator sx={{ '--ListItemDecorator-size': '36px' }}>
                                        {/* <Avatar sx={{
                                            bgcolor: deepOrange[500],
                                            color: "#ffffff",
                                            width: 30,
                                            height: 30,
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            alignItems: "center",
                                        }}>
                                            {`${disease?.disease_name ? disease?.disease_name?.charAt(0).toUpperCase() : ""}`}
                                        </Avatar> */}
                                        <AvatarAT value={disease?.disease_name} flag="SUPPLIER" reference_id={disease?.disease_id} uniqueKey={disease?.disease_id} size={'xs'}>

                                        </AvatarAT>
                                    </ListItemDecorator>

                                    <ListItemContent >
                                        {/* <Typography level="title-sm"
                                            style={{
                                                color: selectNav === index ? 'white' : 'inherit', // Change background color if row is selected
                                            }}>{disease?.disease_code}</Typography>
                                        <Typography level="body-sm" noWrap
                                            style={{
                                                color: selectNav === index ? 'white' : 'inherit', // Change background color if row is selected
                                            }}>
                                            {disease?.disease_name}
                                        </Typography> */}
                                        <Typography level="title-sm">{disease?.disease_name}</Typography>

                                        <Stack direction={"row"} columnGap={1} >
                                            <Typography level="body-sm" noWrap>
                                                {disease?.disease_code}
                                            </Typography>
                                            {/* {(supplier?.supp && */}
                                            <Chip
                                                //size="sm"
                                                variant="outlined"
                                                sx={{
                                                    background: 'var(--Main-Header-Background)',
                                                    "--Chip-radius": "5px",
                                                    "--Chip-minHeight": "-200px",

                                                }} >
                                                <Typography level="body-sm" noWrap textColor={"common.white"} fontSize={"10px"} lineHeight={1} justifySelf={"center"}>
                                                    {disease?.severity}</Typography>
                                            </Chip>
                                            {/* )} */}
                                        </Stack>
                                    </ListItemContent>
                                </ListItemButton>
                            </React.Fragment>

                        )
                    }}
                />

            </Stack>
        </FormProvider>
    )
}
export default React.memo(Hcs_disease_form_navigator_sgm);
Hcs_disease_form_navigator_sgm.displayName = "Hcs_disease_form_navigator_sgm"



