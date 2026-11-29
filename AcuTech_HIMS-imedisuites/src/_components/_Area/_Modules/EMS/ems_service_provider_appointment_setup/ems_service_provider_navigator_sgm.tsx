"use client"
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { AV_FadeInOut } from '@acutech_utils/AnimationVariant';
import { Box, Button, Grid, IconButton, ListDivider, Option, Stack, Typography } from '@mui/joy';
import { AnimatePresence, motion } from 'framer-motion';
import * as  React from 'react'
import { FormProvider, useForm } from 'react-hook-form';
import { Virtuoso } from 'react-virtuoso';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';

const Ems_service_provider_navigator_sgm = () => {
    const formMethods = useForm({
        mode: "onBlur",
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
    const handleOnSearchClick = () => { }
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
                            <InputRF name="txt_search_key" label="Search Key" autoComplete='off'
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
                                <Button onClick={handleOnSearchClick} variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>Search</Button>
                                <IconButton variant='soft' color="danger" >

                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>

                    </Grid>

                </Box>

                <Virtuoso
                //   className='scrollbox'
                //   data={sponsorlist?.data ?? []}
                //   components={MUIComponents}
                //   style={{ flexGrow: 1, }}

                //   itemContent={(index) => {
                //     const sponsor = sponsorlist.data[index]
                //     return (
                //       <React.Fragment>
                //         <ListItemButton onClick={() => handleOnEdit(sponsor)}>
                //           <ListItemDecorator sx={{ '--ListItemDecorator-size': '36px' }}>
                //             <Avatar size="sm" src="/static/images/avatar/1.jpg" />
                //           </ListItemDecorator>

                //           <ListItemContent >
                //             <Typography level="title-sm">{sponsor?.sponsor_display_name}</Typography>
                //             <Typography level="body-sm" noWrap>
                //               {sponsor?.sponsor_number}
                //             </Typography>
                //           </ListItemContent>
                //         </ListItemButton>

                //       </React.Fragment>

                //     )
                //   }}
                />

            </Stack>
        </FormProvider>
    )
}
export default React.memo(Ems_service_provider_navigator_sgm);
Ems_service_provider_navigator_sgm.displayName = "Ems_service_provider_navigator_sgm"