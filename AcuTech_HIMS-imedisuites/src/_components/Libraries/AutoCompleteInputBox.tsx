
//@ts-nocheck
//@ts-ignore
'use client';
import React, {
  useEffect,
  Fragment,
  useState,
  useCallback,
  useRef,
} from "react";
import { ClickAwayListener, Popper } from "@mui/base";
import 'regenerator-runtime/runtime';
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import {
  IAutoCompleteInputBoxButtonsrops,

  IInputLayout,

  IKeyValuePair,

  IUserInputMethod,
} from "../Interface/IAutoCompleteInputBoxt";
import autosize from "autosize";
import _uniqueId from "lodash/uniqueId";
import SettingsVoiceIcon from '@mui/icons-material/SettingsVoice';
import Fuse from "fuse.js";
import insertTextAtCursor from "insert-text-at-cursor";
import Check from '@mui/icons-material/Check';
import MicNoneIcon from "@mui/icons-material/MicNone";
import MicIcon from "@mui/icons-material/Mic";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";
import {
  AutocompleteOption,
  Box, Button, ButtonGroup, Chip, Grid, IconButton, Input, List, listClasses, ListItem, ListItemDecorator, Option, Select, Sheet, Stack,
  ToggleButtonGroup, Tooltip,
  Typography
} from "@mui/joy";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormProvider, useForm } from "react-hook-form";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { iconSize_16px, iconSize_17px } from "@acutech_appearance/iconSize";
import { createFilterOptions } from '@mui/joy/Autocomplete';
import { Close } from "@mui/icons-material";
import { SxProps } from "@mui/joy/styles/types";
import { motion } from 'framer-motion';
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";

const tooggleGroupSx: SxProps = {
  height: '26px',
}

const tooggleButtonSx: SxProps = {
  minHeight: '0px',
  height: '24px',
}

const backgroundColorCode = 'var(--Main-Header-Background)';

const defLanguages = [

  {
    "display_lang": "English (India)",
    "locale": "en-IN"
  },
  {
    "display_lang": "हिन्दी",
    "locale": "hi-IN"
  },
];
const rippleVariants = {
  start: { opacity: 1, scale: 0 },
  end: { opacity: 0, scale: 1 },
};


const RippleEffect = () => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: [0, 1.5, 1] }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        borderRadius: '50%',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255, 0, 0, 0.3)', // Changed to red
      }}
    />
  );
};


const AutoCompleteInputBoxButtons: React.FC<
  IAutoCompleteInputBoxButtonsrops
> = ({
  listening,
  handleToggle,
  eleAutoCompleteRef,
  handleChangeMode,
  mode,
  toggleDisabled = false,
  toggleHide = false,
  resetTranscript,
  eleRef,
  label,
  isEditableLabel = false,
  setLabelName,
  toolbarHide,
  setFieldValue,
  handleChangeLang,
  defaultSpokenLanguage
}) => {

    const anchorRef = React.useRef<HTMLDivElement>(null);

    const [slang, setSlang] = React.useState(defaultSpokenLanguage);

    React.useEffect(() => {
      if (defaultSpokenLanguage) {
        setSlang(defaultSpokenLanguage);
      }

    }, [])

    const handleOnMicClick = async () => {
      console.log("handleOnMicClick")


      // comment by sandeep on 10 Apr 2025 : AS now abortListening is async
      // if (listening) {
      //   setTimeout(() => {
      //     
      //   }, 150);
      // } else {

      // setTimeout(() => {

      if (listening) {

        await SpeechRecognition.abortListening();
      }
      resetTranscript();
      await SpeechRecognition.startListening({ continuous: true, interimResults: true, language: slang });

      if (eleAutoCompleteRef && eleAutoCompleteRef.current) {
        eleAutoCompleteRef.current.focus();
      }

      if (eleRef && eleRef.current) {
        eleRef.current.focus();

        if (eleRef.current?.value && eleRef.current?.value !== '') {
          setFieldValue('txt_solo', eleRef.current?.value + ' ');
        }

      }

      // }, 150);
      //}
    };
    const handleClose = (event: React.MouseEvent<Document, MouseEvent>) => {
      if (
        anchorRef.current &&
        anchorRef.current.contains(event.target as HTMLElement)
      ) {
        return;
      }

      //setOpen(false);
    };


    const handleMicHold = async () => {
      resetTranscript();
      await SpeechRecognition.startListening({ interimResults: true });
    };

    const handleMicRelease = async () => {
      await SpeechRecognition.stopListening();
      console.log('Transcript:', transcript);
    };


    const { data: languages } = useQuery({
      queryKey: ["AUTO_COMPLETE_INPUT_LANGUAGE", "Lib"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const res = await GetQuickCodesEP("AUTO_COMPLETE_INPUT_LANGUAGE", true, 5, 1);

         const data = (res?.data as IQuickCode[])

        const languagesList = data?.map((x: IQuickCode) => ({
          "display_lang": x?.description,
          "locale": x?.value
        }));

        return languagesList ?? defLanguages;
      },
    });

    return (
      <Fragment>
        <Stack direction={'row'}

          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: '2px'
          }} ref={anchorRef}>

          <FormLabelAT
            sx={{
              alignSelf: 'end', width: '100%', marginRight: '10px',
              opacity: toolbarHide ? 0.7 : 1
            }}>{
              isEditableLabel && !toolbarHide ?
                (<Input
                  name='lbl_form'
                  variant="plain"
                  onChange={(e) => setLabelName(e.target.value)}
                  value={label} sx={{
                    backgroundColor: 'inherit',
                    width: '100%',
                    padding: '0px 4px',
                    '&.Mui-focused, &:hover': {
                      backgroundColor: 'white',
                      cursor: 'pointer',
                    }
                  }} ></Input>)
                : label

            }</FormLabelAT>

          {!toolbarHide && (
            <Stack direction={'row'}>


              <Select size="sm" sx={{
                "--Select-minHeight": "1.6rem",
                "--joy-fontSize-sm": "0.575rem",
                marginRight: '4px',
              }} value={slang}
                onChange={(e, newValue) => {
                  setSlang(newValue);
                  // handleChangeLang(newValue);
                }}>
                {languages?.map((lItem, index) => (
                  <Option value={lItem.locale} key={lItem.locale}>{lItem.display_lang}</Option>
                ))}
              </Select>


              {(mode == 1) && (
                <ButtonGroup size="sm" className="bg-white mr-1"
                  aria-label="small outlined button group"
                  sx={{
                    marginRight: '4px',
                    borderStyle: 'solid',
                    borderWidth: '1px',
                    borderColor: backgroundColorCode,
                    ...tooggleGroupSx,
                    maxWidth: '75px'
                  }}
                >
                  {/* <Tooltip
                    arrow
                    title={
                      listening ? "Hold to start listening"
                        : "Release to stop listening"
                    }
                  >


                    <Button



                      variant="soft"

                      onMouseDown={handleMicHold}
                      onMouseUp={handleMicRelease}


                      sx={{
                        ...tooggleButtonSx,
                        maxWidth: '33px',
                        position: 'relative',



                        overflow: 'hidden',



                      }}
                    >
                      {listening &&
                        document.activeElement ===
                        (mode === IUserInputMethod.AUTOCOMPLETE ? eleAutoCompleteRef.current : eleRef.current) ? (

                        <React.Fragment>


                          < SettingsVoiceIcon color="error" sx={{
                            ...iconSize_17px
                          }} />

                          {[0.3, 0.6, 0.9].map((delay, index) => (
                            <motion.span
                              key={index}
                              style={{
                                position: 'absolute',
                                width: 32,
                                height: 32,
                                left: 0,
                                top: -5,
                                bottom: 0,
                                right: 0,
                                borderRadius: '50%',
                                backgroundColor: '#b71c1c',
                              }}
                              variants={rippleVariants}
                              initial="start"
                              animate="end"
                              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: delay }}
                            />
                          ))}
                        </React.Fragment>

                      ) : (

                        <SettingsVoiceIcon sx={{
                          ...iconSize_17px
                        }} />

                      )}
                    </Button>
                  </Tooltip> */}

                  <Tooltip
                    arrow
                    title={
                      listening &&
                        document.activeElement ===
                        (mode === IUserInputMethod.AUTOCOMPLETE ? eleAutoCompleteRef.current : eleRef.current)
                        ? "Click to stop listening"
                        : "Click to start listening"
                    }
                  >


                    <Button




                      sx={{
                        ...tooggleButtonSx,
                        maxWidth: '33px',
                        position: 'relative',



                        overflow: 'hidden',

                      }}
                      onClick={handleOnMicClick}>
                      {listening &&
                        document.activeElement ===
                        (mode === IUserInputMethod.AUTOCOMPLETE ? eleAutoCompleteRef.current : eleRef.current) ? (

                        <React.Fragment>


                          < MicIcon color="error" sx={{
                            ...iconSize_17px
                          }} />

                          {[0.3, 0.6, 0.9].map((delay, index) => (
                            <motion.span
                              key={index}
                              style={{
                                position: 'absolute',
                                width: 32,
                                height: 32,
                                left: 0,
                                top: -5,
                                bottom: 0,
                                right: 0,
                                borderRadius: '50%',
                                backgroundColor: '#b71c1c',
                              }}
                              variants={rippleVariants}
                              initial="start"
                              animate="end"
                              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: delay }}
                            />
                          ))}
                        </React.Fragment>

                      ) : (

                        <MicNoneIcon sx={{
                          ...iconSize_17px
                        }} />

                      )}
                    </Button>
                  </Tooltip>

                  <Popper
                    open={false}
                    anchorEl={anchorRef.current}
                    role={undefined}
                    transition
                    disablePortal
                  >
                    {({ TransitionProps, placement }) => (
                      <Sheet>
                        <ClickAwayListener onClickAway={() => { }}>
                          {/* onClickAway={handleClose} */}
                          <Box style={{ minWidth: 250 }}>
                            Item i
                            <Input
                              variant="outlined"
                              size="sm"
                              sx={{ margin: "dense" }}
                            //label="Search"
                            ></Input>
                          </Box>
                        </ClickAwayListener>
                      </Sheet>
                    )}
                  </Popper>
                </ButtonGroup>
              )}


              {toggleHide === true ? (

                mode == 0 ?
                  <ButtonGroup size="sm"
                    aria-label="small outlined button group"
                    sx={{
                      marginRight: '4px',
                      borderStyle: 'solid',
                      borderWidth: '1px',
                      borderColor: backgroundColorCode,
                      opacity: toggleDisabled ? '0.5' : '1',
                      ...tooggleGroupSx
                    }}
                  >
                    <Tooltip arrow title="Autocomplete Mode">
                      <IconButton
                        disabled={toggleDisabled}
                        value={IUserInputMethod.AUTOCOMPLETE}
                        className={"p-1"}
                        aria-label="left aligned"
                        sx={{
                          ...tooggleButtonSx,
                          backgroundColor: mode == 1 ? backgroundColorCode : 'white',
                          '&:hover': {
                            backgroundColor: mode == 1 ? backgroundColorCode : 'white',
                          }
                        }}
                      >
                        <PlaylistAddCheckIcon
                          sx={{
                            ...iconSize_17px,
                            color: mode == 1 ? 'white' : toggleDisabled ? 'GrayText' : 'black'
                          }} />
                      </IconButton>
                    </Tooltip>

                  </ButtonGroup>
                  :

                  <ButtonGroup size="sm"
                    //color="secondary"
                    aria-label="small outlined button group"
                    sx={{
                      marginRight: '4px',
                      borderStyle: 'solid',
                      borderWidth: '1px',
                      borderColor: backgroundColorCode,
                      opacity: toggleDisabled ? '0.5' : '1',
                      ...tooggleGroupSx
                    }}
                  >
                    <Tooltip arrow title="Writing Mode">
                      <IconButton
                        disabled={toggleDisabled}
                        value={IUserInputMethod.TRIBUTE}
                        className={"p-1"}
                        aria-label="left aligned"
                        sx={{
                          ...tooggleButtonSx,
                          backgroundColor: mode == 1 ? backgroundColorCode : 'white',
                          '&:hover': {
                            backgroundColor: mode == 1 ? backgroundColorCode : 'white',
                          }
                        }}
                      >
                        <StickyNote2Icon sx={{
                          ...iconSize_16px,
                          color: mode == 1 ? 'white' : toggleDisabled ? 'GrayText' : 'black'
                        }} />
                      </IconButton>
                    </Tooltip>

                  </ButtonGroup>

              ) : (
                <ToggleButtonGroup
                  size="sm"
                  disabled={toggleDisabled}
                  sx={{
                    borderStyle: 'solid',
                    borderWidth: '1px',
                    opacity: toggleDisabled ? '0.5' : '1',
                    borderColor: toggleDisabled ? 'GrayText' : backgroundColorCode,
                    ...tooggleGroupSx
                  }}
                  variant="plain"
                  onChange={handleChangeMode}
                >

                  <Tooltip arrow title="Writing Mode">
                    <IconButton
                      disabled={toggleDisabled}
                      value={IUserInputMethod.TRIBUTE}
                      aria-label="left aligned"
                      sx={{
                        '--IconButton-size': '1.6rem',
                        ...tooggleButtonSx,
                        backgroundColor: mode == 1 ? backgroundColorCode : 'white',
                        '&:hover': {
                          backgroundColor: mode == 1 ? backgroundColorCode : 'white',
                        }
                      }}
                    >
                      <StickyNote2Icon sx={{
                        ...iconSize_16px,
                        color: mode == 1 ? 'white' : toggleDisabled ? 'GrayText' : 'black'
                      }} />
                    </IconButton>
                  </Tooltip>


                  <Tooltip arrow title="Autocomplete Mode">
                    <IconButton
                      disabled={toggleDisabled}
                      value={IUserInputMethod.AUTOCOMPLETE}
                      aria-label="left aligned"
                      sx={{
                        '--IconButton-size': '1.6rem',
                        ...tooggleButtonSx,
                        backgroundColor: mode == 0 ? backgroundColorCode : 'white',
                        '&:hover': {
                          backgroundColor: mode == 0 ? backgroundColorCode : 'white',
                        }
                      }}>

                      <PlaylistAddCheckIcon
                        sx={{
                          ...iconSize_17px,
                          color: mode == 0 ? 'white' : toggleDisabled ? 'GrayText' : 'black',
                        }} />
                    </IconButton>
                  </Tooltip>


                </ToggleButtonGroup>
              )}
            </Stack>
          )}



        </Stack>
      </Fragment >
    );
  };

const AutoCompleteInputBox: React.FC<IInputLayout> = ({
  list,
  label,
  isEditableLabel = false,
  keyValue = { key: "metadata_id", value: "metadata" },
  onBlur,
  For,
  selectedValue,
  selectedMode = IUserInputMethod.AUTOCOMPLETE,
  toggleDisabled,
  toggleHide,
  onLabelChange,
  toolbarHide = false,
  isDateListVisible = false,
  fieldItem,
  defaultSpokenLanguage = 'en-IN',
  multiple=true

}) => {

  const formMethods = useForm({
    defaultValues: {
      auto_meta: [],
      txt_solo: ""
    }
  });

  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue: setFieldValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const [mode, setMode] = useState<IUserInputMethod>(
    IUserInputMethod.AUTOCOMPLETE
  );

  const [options, setOptions] = React.useState<IKeyValuePair[]>([]);
  const [value, setValue] = React.useState<IKeyValuePair[] | null>([]);
  const [inputValue, setInputValue] = React.useState("");
  // const [selectedLang, setSelectedLang] = React.useState(defaultSpokenLanguage);
  const eleRef = useRef(null);
  const eleAutoCompleteRef = useRef(null);
  const eleContainerRef = useRef(null);
  const mySpeechRef = useRef('');
  const [id] = useState(_uniqueId("prefix-"));
  const [open, setOpen] = React.useState(false);


  const { transcript, resetTranscript, listening, finalTranscript, interimTranscript } = useSpeechRecognition({
    clearTranscriptOnListen: true
  });

  // useEffect(() => {
  //   if (defaultSpokenLanguage) {
  //     setSelectedLang(defaultSpokenLanguage);
  //   }
  // }, [defaultSpokenLanguage])

  useEffect(() => {
    debugger;
    if (mode === IUserInputMethod.AUTOCOMPLETE) {

      if (document.activeElement === eleAutoCompleteRef.current) {
        setInputValue(interimTranscript);
      }
    } else {
      //TODO SANDEEP ON 24 JUNE 2024

      if (document.activeElement === eleRef.current) {

        eleRef.current.value = '';
        insertTextAtCursor(eleRef.current, mySpeechRef.current + interimTranscript + ' ');
        /// resetTranscript();
      }

    }
    return () => { };
  }, [interimTranscript, mode]);



  useEffect(() => {
    const init = async () => {
      if (mode === IUserInputMethod.AUTOCOMPLETE) {
        // if (document.activeElement === eleAutoCompleteRef.current) {
        //   setInputValue(finalTranscript);
        // }

      } else {

        if (document.activeElement === eleRef.current) {

          if (
            listening && finalTranscript !== undefined &&
            finalTranscript.trim().length > 0
          ) {
            console.log("finalTranscript", finalTranscript)
            eleRef.current.value = '';
            insertTextAtCursor(eleRef.current, mySpeechRef.current + finalTranscript + ' ');
            mySpeechRef.current = eleRef.current.value;
          }

          resetTranscript();
          await SpeechRecognition.stopListening();
          await SpeechRecognition.startListening({ continuous: true, interimResults: true });
        }
      }
    }





    init();

    return () => { };
  }, [finalTranscript, mode]);

  const resetMic = async () => {
    console.log('currentTarget-', "resetMic");
    if (mode === IUserInputMethod.AUTOCOMPLETE) {
      if (document.activeElement !== eleAutoCompleteRef.current) {
        resetTranscript();
        await SpeechRecognition.abortListening();

      }
    } else {
      if (document.activeElement !== eleRef.current) {





        await SpeechRecognition.abortListening();





        resetTranscript();

      }
    }

  };

  useEffect(() => {

    if (mode === IUserInputMethod.AUTOCOMPLETE) {
    } else {
      autosize(eleRef.current);
    }

    return () => {
      if (eleRef.current !== null) {
        autosize.destroy(eleRef.current);
      }
    };
  }, [mode, list]);

  const [labelName, setLabelName] = useState(label as string);

  var autoMetaAutoComplete = watch("auto_meta");
  React.useEffect(() => {
    if (mode === IUserInputMethod.AUTOCOMPLETE) {
      setValue(autoMetaAutoComplete);
    }
  }, [autoMetaAutoComplete, selectedValue, For]);

  React.useEffect(() => {

    setMode(selectedMode);
    if (Array.isArray(selectedValue) && selectedValue[0]?.[keyValue.value]) {

      if (selectedMode === IUserInputMethod.AUTOCOMPLETE) {
        setFieldValue("auto_meta", selectedValue);
      } else {
        let txtValue: IKeyValuePair = selectedValue[0];
        setFieldValue("txt_solo", txtValue?.[keyValue.value]);
        mySpeechRef.current = txtValue?.[keyValue.value] + ' ';
      }
    } else if (!Array.isArray(selectedValue) &&
      selectedValue && selectedValue != "" && selectedMode === IUserInputMethod.TRIBUTE) {

      setFieldValue("txt_solo", selectedValue + ' ');
      mySpeechRef.current = selectedValue;
    } else {
      if (selectedMode === IUserInputMethod.AUTOCOMPLETE) {
        setFieldValue("auto_meta", []);
      } else {
        setFieldValue("txt_solo", "");
        mySpeechRef.current = "";
      }
    }

  }, [selectedValue, selectedMode, For]);


  const handleBlur = useCallback(async (e) => {

    const currentTarget = e.currentTarget;


    setTimeout(async () => {

      if (!currentTarget.contains(document.activeElement)) {
        let dyValue;
        if (mode === IUserInputMethod.AUTOCOMPLETE) {
          dyValue = value.map((res) => (res.value ?? res));
        } else {
          dyValue = [{ [keyValue.key]: null, [keyValue.value]: eleRef.current.value ?? "", item_id: null }];
        }

        console.log('currentTarget-794--', !currentTarget.contains(document.activeElement));
        resetMic();
        console.log('currentTarget-after--resetMic', !currentTarget.contains(document.activeElement));

        onBlur && onBlur({
          For,
          mode: IUserInputMethod[mode],
          value: dyValue,
          labelName: labelName,
          fieldItem: fieldItem
        });

        onLabelChange && onLabelChange({
          For,
          label: labelName,
        });

        mySpeechRef.current = "";

      }
    }, 0);

  },
    [For, selectedMode, mode, value, labelName, fieldItem, selectedValue]
  );



  const onHandleLabelChange = useCallback(
    (e) => {
      onLabelChange({
        For,
        label: e.target.value,
      });
    },
    [For, mode, value]
  );

  const handleChangeMode = () => {

    SpeechRecognition.stopListening();
    setMode(
      mode === IUserInputMethod.AUTOCOMPLETE
        ? IUserInputMethod.TRIBUTE
        : IUserInputMethod.AUTOCOMPLETE
    );

    setTimeout(() => {

      if (mode === 1 &&
        eleAutoCompleteRef && eleAutoCompleteRef.current) {
        eleAutoCompleteRef.current.focus();
      }

      if (mode === 0 && eleRef && eleRef.current) {
        eleRef.current.focus();
      }

    }, 50);

  };

  const handleOnkeyUp = React.useCallback((eKey) => {
    if (eleRef.current && mySpeechRef.current && document.activeElement === eleRef.current) {
      mySpeechRef.current = eleRef.current?.value;
    }

  }, [eleRef, mySpeechRef])

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };


  const setupInit = (mList: []) => {

    const options = {
      includeScore: true,

      keys: [keyValue.value],
    };
    const fuse = new Fuse(mList, options);
    var tributeAttributes = {
      autocompleteMode: true,
      noMatchTemplate: "",
      values: function (text, cb) {
        var dddd = fuse
          .search(text)
          .slice(0, 12)
          .map(function (ind, item) {
            return {
              key: ind.item[keyValue.key],
              value: ind.item[keyValue.value],
            };
          });

        cb(dddd);
      },
      //	values: dList,
      lookup: "value",
      allowSpaces: true,
      fillAttr: "value",
      // Limits the number of items in the menu
      menuItemLimit: 10,

      // specify the minimum number of characters that must be typed before menu appears
      ///	menuShowMinLength: 3,
      selectTemplate: function (item) {
        if (typeof item === "undefined") return null;
        if (this.range.isContentEditable(this.current.element)) {
          return (
            '<span contenteditable="false"><a>' +
            item.original.value +
            "</a></span>"
          );
        }

        return item.original.value;
      },
      menuItemTemplate: function (item) {
        return item.string;
      },
    };
    let tribueOpt: any = Object.assign(
      {
        menuContainer: eleContainerRef.current,
      },
      tributeAttributes
    );

  };

  const handleOnMicMouseDown = async () => {
    await SpeechRecognition.startListening({ language: selectedLang, interimResults: true });
  };
  const handleOnMicMouseUp = async () => {
    await SpeechRecognition.stopListening();
  };




  const OPTIONS_LIMIT = 20;

  const defaultFilterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: option => option[keyValue.value],
    ignoreCase: true,
    ignoreAccents: true
  });


  if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
    return null;
  }

  const handleChangeLang = async (vLang) => {
    // setSelectedLang(vLang)
    if (listening) {
      await SpeechRecognition.stopListening();
    }

  }
  return (
    <Box
      gap={2}
      onBlur={handleBlur}
    >
      <AutoCompleteInputBoxButtons
        eleAutoCompleteRef={eleAutoCompleteRef}
        handleChangeMode={handleChangeMode}
        handleToggle={handleToggle}
        listening={listening}
        resetTranscript={resetTranscript}
        mode={mode}
        toggleDisabled={toggleDisabled}
        toggleHide={toggleHide}
        eleRef={eleRef}
        isEditableLabel={isEditableLabel}
        label={labelName}
        toolbarHide={toolbarHide}
        setLabelName={setLabelName}
        setFieldValue={setFieldValue}
        handleChangeLang={handleChangeLang}
        defaultSpokenLanguage={defaultSpokenLanguage}
      ></AutoCompleteInputBoxButtons>

      <FormProvider {...formMethods}>
        <Grid container columnSpacing={1}>
          <Grid xs={12} sm={12}>
            {mode === IUserInputMethod.AUTOCOMPLETE ? (
              <React.Fragment>
                <AutoCompleteRF<IKeyValuePair>
                  name="auto_meta"
                  sx={{ minHeight: "45px" }}
                  freeSolo
                  openOnFocus
                  optionList={list ? list : []}
                  eleAutoCompleteRef={eleAutoCompleteRef}
                  multiple={multiple ?? true}
                  disabled={toolbarHide}
                  autoHighlight
                  filterOptions={(options, params) => {
                    let ifExists = false;

                    if (params?.inputValue !== "") {
                      options?.some(function (item) {
                        if (
                          item?.[keyValue.value]?.trim().toLowerCase() ===
                          params.inputValue.trim().toLowerCase()
                        ) {
                          ifExists = true;
                        }
                      });

                      if (!ifExists) {
                        options.unshift({
                          [keyValue.key]: 0,
                          [keyValue.value]: params.inputValue,
                          item_id: null,
                          id: null,
                        });
                      }
                    }

                    return defaultFilterOptions(options, params).slice(
                      0,
                      OPTIONS_LIMIT
                    );
                  }}
                  renderTags={(tags, getTagProps) =>
                    tags.map((option: IKeyValuePair, index) => (
                      <Chip
                        variant="solid"
                        key={option?.id}
                        endDecorator={<Close fontSize="sm" />}
                        {...getTagProps({ index })}
                        color="primary"
                      >
                        {option[keyValue.value]}
                      </Chip>
                    ))
                  }
                  getOptionLabel={(option: IKeyValuePair) =>
                    `${option[keyValue.value]}`
                  }
                  renderOption={(propss: any, option: IKeyValuePair) => (
                    <AutocompleteOption {...propss} key={option[keyValue.key]}>
                      {option[keyValue.value]}
                    </AutocompleteOption>
                  )}
                  isOptionEqualToValue={(
                    option: IKeyValuePair,
                    value: IKeyValuePair
                  ) => option[keyValue.value] === value[keyValue.value]}
                  onInputChange={(event: any, newInputValue: any) => {
                    return setInputValue(newInputValue);
                  }}
                  inputVal={inputValue}
                />
              </React.Fragment>
            ) : (
              <React.Fragment>
                <TextAreaRF
                  onKeyUp={handleOnkeyUp}
                  disabled={toolbarHide}
                  name="txt_solo"
                  slotProps={{
                    textarea: {
                      ref: eleRef,
                    },
                  }}
                  minRows={3}
                // onBlur={()=>{
                //   alert("Hello");
                // }}
                ></TextAreaRF>
              </React.Fragment>
            )}
          </Grid>
        </Grid>
      </FormProvider>
    </Box>
  );
};

export default React.memo(AutoCompleteInputBox);

AutoCompleteInputBox.displayName = 'AutoCompleteInputBox';
