'use client';
import { Accordion, AccordionDetails, AccordionGroup, AccordionSummary, Avatar, Box, CardOverflow, Checkbox, Divider, FormLabel, Grid, IconButton, Option, Stack, Typography } from "@mui/joy";
import React, { useCallback, useEffect, useRef, useState } from "react";
import 'react-calendar-timeline/lib/Timeline.css';
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Card, CardContent, List, ListItem, ListItemContent, ListItemDecorator } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SendIcon from '@mui/icons-material/Send';
import AttachmentIcon from '@mui/icons-material/Attachment';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    shift,
    useDismiss,
    useRole,
    useClick,
    useInteractions,
    FloatingFocusManager,
    useId
} from "@floating-ui/react";
//import { createUploadWidget } from 'cloudinary-react';
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverDescription,
    PopoverHeading,
    PopoverClose
} from "./Popover";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@mui/material";
import { AxiosCore } from "@acutech_WEP/Base/baseEndPoints";
import { createContext, } from "react";
type ImessagesList = {
    id: number;
    Name: string | null;
};

const Hcs_ot_schedule_form_messaging_segment = React.forwardRef((props, ref) => {

    const [messagesList, setmessagesList] = React.useState<ImessagesList[]>([]);
    const initValues = {

        txt_message: '',
        ddl_message_by: '',
        date_message: new Date(),
    };

    const formMethods = useForm({
        defaultValues: initValues,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        control,

        formState: { isValid: fromIsValid },
    } = formMethods;

    // const {
    //     fields: checkLists,
    //     append: addcheckLists,
    //     remove: removecheckLists,
    //     update: updatecheckLists,
    //   } = useFieldArray({
    //     control,
    //     name: "checkLists",
    //   });

    const [isOpen, setIsOpen] = React.useState(false);

    const { refs, floatingStyles, context } = useFloating({
        open: isOpen,
        onOpenChange: setIsOpen,

        middleware: [
            offset(5),
            flip({

                fallbackAxisSideDirection: "end",
                padding: 5
            }),
            shift({ padding: 5 })
        ],
        whileElementsMounted: autoUpdate
    });

    const click = useClick(context);
    const dismiss = useDismiss(context);
    const role = useRole(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
        click,
        dismiss,
        role
    ]);

    const headingId = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const handelonaddclick = () => {
        console.log("inputRef", inputRef.current);
    };


    const mutation = useMutation({
        mutationFn: (newTodo) => {
            return AxiosCore.post('/todos', newTodo);
        },
    });

    const [loaded, setLoaded] = useState(false);

    // useEffect(() => {
    //   // Check if the script is already loaded
    //   if (!loaded) {
    //     const uwScript = document.getElementById("uw");
    //     if (!uwScript) {
    //       // If not loaded, create and load the script
    //       const script = document.createElement("script");
    //       script.setAttribute("async", "");
    //       script.setAttribute("id", "uw");
    //       script.src = "https://upload-widget.cloudinary.com/global/all.js";
    //       script.addEventListener("load", () => setLoaded(true));
    //       document.body.appendChild(script);
    //     } else {
    //       // If already loaded, update the state
    //       setLoaded(true);
    //     }
    //   }
    // }, [loaded]);

    //     const initializeCloudinaryWidget = () => {
    //       if (loaded) {
    //      var my = Window.clou
    //         var myWidget = window.cloudinary.createUploadWidget(
    //           uwConfig,
    //           (error, result) => {
    //             if (!error && result && result.event === "success") {
    //               console.log("Done! Here is the image info: ", result.info);
    //               setPublicId(result.info.public_id);
    //             }
    //          }
    //         );

    //         // document.getElementById("upload_widget").addEventListener(
    //         //   "click",
    //         //   function () {
    //         //     myWidget.open();
    //         //   },
    //         //   false
    //         // );
    //       }
    // };
    const widgetRef = useRef<any>(null);

    const handleUpload = (error: any, result: any) => {
        if (!error && result && result.event === 'success') {
            console.log('Done! Here is the image info: ', result.info);
            // setPublicId(result.info.public_id); // Uncomment if you want to set the public ID
        }
    };

    React.useEffect(() => {
        const uwConfig = {
            cloudName: 'your-cloud-name',
            uploadPreset: 'your-upload-preset',
        };

        //widgetRef.current =window.cloudinary.createUploadWidget (uwConfig, handleUpload);
    }, []);

    const openWidget = () => {
        widgetRef.current.open();
    };






    return (
        <LayoutSet1 title='Comment'

            toolbar={
                <Stack alignItems={'end'} paddingLeft={'10px'} paddingRight={'10px'} paddingTop={'5px'}>

                    <IconButton ref={refs.setReference} {...getReferenceProps()} sx={{
                        minHeight: "1.3rem",
                        width: '20px'
                    }} size="sm" variant="solid" >
                        <FilterAltIcon sx={{ ...iconSize_15px }} />
                    </IconButton>

                </Stack>
            }

        >

            <React.Fragment>

                <FormProvider {...formMethods}>

                    <Card
                        variant="outlined"
                        sx={{
                            paddingLeft: '1px',
                            paddingRight: '1px',
                            paddingBottom: '5px',
                            paddingTop: '5px',
                            overflow: 'hidden',
                        }} >

                        <Grid container rowGap={0.5}>

                            <Grid xs={12} sm={12} md={12}>

                                <List
                                    aria-labelledby="ellipsis-list-demo"
                                    sx={{ '--ListItemDecorator-size': '56px' }}
                                >
                                    <ListItem  >

                                        <Card variant="outlined" sx={{
                                            padding: '5px'
                                        }}>
                                            <CardContent>
                                                <Stack direction={'row'}>
                                                    <ListItemDecorator>
                                                        <Avatar
                                                            sx={{
                                                                bgcolor: '#e6e6e6',
                                                                color: 'black',
                                                                width: 35,
                                                                height: 35,
                                                                fontSize: "11px",
                                                                fontWeight: 400,
                                                                alignItems: 'center'
                                                            }}
                                                        >
                                                            {'PK'}
                                                        </Avatar>
                                                    </ListItemDecorator>
                                                    <ListItemContent>
                                                        <Typography level="title-sm">Brunch this weekend?</Typography>
                                                        <Typography level="body-xs" fontSize={9}>21/10/2023 11:16 AM</Typography>
                                                        <Typography level="body-sm">
                                                            I&apos;ll be in your neighborhood doing errands this Tuesday.
                                                        </Typography>
                                                    </ListItemContent>


                                                </Stack>
                                            </CardContent>
                                        </Card>





                                    </ListItem>

                                    {/* <ListItem  >

                                        <Card variant="outlined" sx={{
                                            padding: '5px'
                                        }}>
                                            <CardContent>
                                                <Stack direction={'row'}>
                                                    <ListItemDecorator >
                                                        <Avatar
                                                            sx={{
                                                                bgcolor: '#e6e6e6',
                                                                color: 'black',
                                                                width: 35,
                                                                height: 35,
                                                                fontSize: "11px",
                                                                fontWeight: 400,
                                                                alignItems: 'center'
                                                            }}
                                                        >
                                                            {'PK'}
                                                        </Avatar>
                                                    </ListItemDecorator>
                                                    <ListItemContent>
                                                        <Typography level="title-sm">Brunch this weekend?</Typography>
                                                        <Typography level="body-xs" fontSize={9}>21/10/2023 11:16 AM</Typography>
                                                        <Typography level="body-sm">
                                                            I&apos;ll be in your neighborhood doing errands this Tuesday.
                                                        </Typography>
                                                    </ListItemContent>


                                                </Stack>
                                            </CardContent>
                                        </Card>





                                    </ListItem> */}

                                </List>

                            </Grid>

                            <Grid xs={12} sm={12} md={12}>
                                <Divider></Divider>
                            </Grid>

                            <Grid xs={12} sm={12} md={12}>



                                <Stack direction={'row'} paddingLeft={'10px'} paddingRight={'10px'} columnGap={1}>
                                    <FormLabel sx={{ flex: '1 0 auto' }} >Message As :</FormLabel>
                                    <SelectRF variant={'plain'} indicator={<React.Fragment></React.Fragment>}
                                        sx={{ width: '100%' }} placeholder='Pradum Kumar' name="ddl_message_by">
                                        {/* <Option value={'messae'} >{''}</Option> */}
                                    </SelectRF>
                                </Stack>

                            </Grid>

                            <Grid xs={12} sm={12} md={12}>

                                <Stack paddingLeft={'10px'} paddingRight={'10px'}>

                                    <InputRF sx={{ height: "36px" }}
                                        //ref={inputRef}
                                        startDecorator={
                                            <IconButton>

                                                <AttachmentIcon fontSize="large" />
                                            </IconButton>
                                        }
                                        label={null}
                                        endDecorator={
                                            // <Stack marginLeft={'5px'}>
                                            //<SendIcon sx={{ ...iconSize_15px }} />
                                            <IconButton
                                                onClick={() => {
                                                    //mutation.mutate({ id: new Date(), title: 'Do Laundry' })
                                                }}

                                                size="sm"
                                                //aria-label="Add"
                                                //variant="solid"
                                                // color="primary"
                                                sx={{
                                                    marginLeft: "5px",
                                                    //minHeight: "1vh",
                                                    //marginTop: "20px",
                                                    /// maxHeight: "34px",
                                                    //backgroundColor: "#4338ca ",
                                                    //color: "white",
                                                }}
                                            >

                                                <SendIcon sx={{ ...iconSize_15px }} />
                                            </IconButton>

                                            // </Stack>




                                        } placeholder="Write Comment" name="txt_message"


                                    ></InputRF>
                                </Stack>

                            </Grid>




                        </Grid>



                    </Card>



                </FormProvider>

                {isOpen && (

                    <FloatingFocusManager context={context} modal={false}>

                        <Stack sx={{
                            zIndex: '1',
                            width: '200px',

                        }}
                            ref={refs.setFloating}
                            style={floatingStyles}
                            {...getFloatingProps()}
                        >

                            <Card
                                variant="outlined"
                                sx={{
                                    paddingLeft: '1px',
                                    paddingRight: '1px',
                                    paddingBottom: '5px',
                                    paddingTop: '5px',
                                    overflow: 'hidden',
                                }} >


                                <AccordionGroup sx={{ maxWidth: 400 }}>
                                    <Accordion>
                                        <AccordionSummary>Moment</AccordionSummary>
                                        <AccordionDetails>
                                            <List aria-labelledby="ellipsis-list-demo"
                                                sx={{ '--ListItemDecorator-size': '56px', maxWidth: 200, }}

                                            >
                                                <ListItem sx={{
                                                    padding: '5px'
                                                }}>

                                                    <Stack direction={'row'} spacing={1}>
                                                        <Checkbox size="sm"></Checkbox>
                                                        <Typography level="title-sm">Pre OT</Typography>
                                                    </Stack>


                                                </ListItem>

                                                <ListItem sx={{
                                                    padding: '5px'
                                                }}>

                                                    <Stack direction={'row'} spacing={1}>
                                                        <Checkbox variant="outlined" size="sm"></Checkbox>
                                                        <Typography level="title-sm">During OT</Typography>
                                                    </Stack>
                                                </ListItem>

                                                <ListItem sx={{
                                                    padding: '5px'
                                                }}>
                                                    <Stack direction={'row'} spacing={1}>
                                                        <Checkbox size="sm"></Checkbox>
                                                        <Typography level="title-sm">Post OT</Typography>
                                                    </Stack>
                                                </ListItem>

                                            </List>
                                        </AccordionDetails>
                                    </Accordion>

                                    <Accordion>
                                        <AccordionSummary sx={{

                                        }}>Message By</AccordionSummary>
                                        <AccordionDetails>
                                            <Divider></Divider>
                                            <List
                                                aria-labelledby="ellipsis-list-demo"
                                                sx={{ '--ListItemDecorator-size': '56px', }} >

                                                <ListItem sx={{
                                                    padding: '0px'
                                                }}>
                                                    <ListItemDecorator sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <Checkbox size="sm"></Checkbox>
                                                    </ListItemDecorator>
                                                    <ListItemContent>
                                                        <Typography level="title-sm">Sandeep Kumar</Typography>
                                                    </ListItemContent>
                                                </ListItem>
                                                <ListItem sx={{
                                                    padding: '0px'
                                                }}>
                                                    <ListItemDecorator sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <Checkbox size="sm"></Checkbox>
                                                    </ListItemDecorator>
                                                    <ListItemContent>
                                                        <Typography level="title-sm">Manish Kumar</Typography>
                                                    </ListItemContent>
                                                </ListItem>

                                                <ListItem sx={{
                                                    padding: '0px'
                                                }}>
                                                    <ListItemDecorator sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <Checkbox size="sm"></Checkbox>
                                                    </ListItemDecorator>
                                                    <ListItemContent>
                                                        <Typography level="title-sm">Pradum Kumar</Typography>
                                                    </ListItemContent>
                                                </ListItem>

                                                <ListItem sx={{
                                                    padding: '0px'
                                                }}>
                                                    <ListItemDecorator sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <Checkbox size="sm"></Checkbox>
                                                    </ListItemDecorator>
                                                    <ListItemContent>
                                                        <Typography level="title-sm">Raja Rajput</Typography>
                                                    </ListItemContent>
                                                </ListItem>



                                            </List>
                                        </AccordionDetails>
                                    </Accordion>

                                </AccordionGroup>

                            </Card>


                        </Stack>

                    </FloatingFocusManager>

                )}

            </React.Fragment>

        </LayoutSet1>


    );

});

export default React.memo(Hcs_ot_schedule_form_messaging_segment);

Hcs_ot_schedule_form_messaging_segment.displayName = 'Hcs_ot_schedule_form_messaging_segment';


