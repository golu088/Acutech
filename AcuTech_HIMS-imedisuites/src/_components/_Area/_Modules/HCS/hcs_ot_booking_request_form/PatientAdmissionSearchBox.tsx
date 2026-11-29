// import * as React from "react";
// import Button from "@mui/material/Button";
// import Dialog from "@mui/material/Dialog";
// import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import {
//   Avatar,
//   IconButton,
//   Grid,
//   Slide,
//   Typography,
//   ToggleButtonGroup,
//   ToggleButton,
//   TextField,
//   InputAdornment,
//   Tooltip,
//   Autocomplete,
//   createFilterOptions,
//   CircularProgress,
//   Divider,
//   Stack,
// } from "@mui/material";
// import { TransitionProps } from "@mui/material/transitions";
// import { useRouter } from "next/navigation";
// import { useForm, FormProvider } from "react-hook-form";
// import { deepOrange } from "@mui/material/colors";
// //import { IGetPatientSearchEP } from "../../../../WebEndPoints/HCS/Interface/IWEP_Patient";
// import { Box } from "@mui/system";
// import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
// import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
// import { colorDangerCSS, colorTealCss } from "@acutech_appearance/customStyle";
// import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
// import { AutocompleteOption } from "@mui/joy";

// interface Props {
//   handleOnSelect: (data: JSON, flag: boolean) => void;
// }

// const Transition = React.forwardRef(function Transition(
//   props: TransitionProps & {
//     children: React.ReactElement;
//   },
//   ref: React.Ref<unknown>
// ) {
//   return <Slide direction="up" ref={ref} {...props} />;
// });

// const filterPatientOptions = createFilterOptions<unknown>();
// interface IinitValues {
//   registration?: IGetPatientSearchEP | null;
//   admission?: IGetPatientSearchEP | null;
// }
// const PatientSearchSearchBox: React.FC<Props> = ({ handleOnSelect }) => {
//   const top100Films = [
//     { title: "The Shawshank Redemption", year: 1994 },
//     { title: "The Godfather", year: 1972 },
//     { title: "The Godfather: Part II", year: 1974 },
//   ];
//   const initValues = {
//     registration: null,
//     admission: null,
//   };
//   const router = useRouter();
//   const formMethods = useForm({
//     defaultValues: initValues,
//   });
//   const { getValues, reset, handleSubmit, watch } = formMethods;
//   const [toogleAlignment, setToggleAlignment] = React.useState("new_admission");
//   const [onButtonShow, setOnButtonShow] = React.useState<boolean>(false);
//   const [loading, setLoading] = React.useState<boolean>(false);
//   const [SelectionProperty, setSelectionProperty] = React.useState({
//     isShowing: true,
//   });
//   const [AdvanceSelectionProperty, setAdvanceSelectionProperty] = React.useState({
//     isShowing: false,
//   });
//   const selectedRegistration: IGetPatientSearchEP = watch("registration");
//   const selectedAdmission: IGetPatientSearchEP = watch("admission");
//   React.useEffect(() => {
//     console.log("selectedRegistration", selectedRegistration);
//     if (selectedRegistration?.patient_id > 0) {
//       handleOnSelect(selectedRegistration, false);
//     }
//   }, [selectedRegistration]);
//   React.useEffect(() => {
//     console.log("selectedAdmission", selectedAdmission);
//     if (selectedAdmission?.patient_id > 0) {
//       handleOnSelect(selectedAdmission, false);
//     }
//   }, [selectedAdmission]);
//   const handleClickOpen = () => {
//     setSelectionProperty({ isShowing: true });
//   };
//   const handleOnAdvanceSearchSelect = React.useCallback(
//     (data, flag) => {
//       console.log("DATA", data, flag);
//       setAdvanceSelectionProperty({ isShowing: flag });
//     },
//     [AdvanceSelectionProperty]
//   );
//   const handleOnAdvanceSelect = React.useCallback((flag: boolean) => {
//     setAdvanceSelectionProperty({ isShowing: true });
//   }, []);

//   const handleToogleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
//     setToggleAlignment(newAlignment);
//   };

//   return (
//     <React.Fragment>
//       <FormProvider {...formMethods}>
//         <Box>
//           <LayoutSet1
//             title="Search Patient"
//             toolbar={
//               <ToggleButtonGroup
//                 color="warning"
//                 size="small"
//                 value={toogleAlignment}
//                 exclusive
//                 onChange={handleToogleChange}
//                 sx={{
//                   "& .MuiToggleButton-root": { lineHeight: { xs: 0.8, sm: 0.5 }, ml: "32px" },
//                 }}
//               >
//                 <ToggleButton value="admitted_patient" onClick={() => setOnButtonShow(true)}>
//                   Admitted Patient
//                 </ToggleButton>
//                 <ToggleButton value="new_admission" onClick={() => setOnButtonShow(false)}>
//                   New Admission
//                 </ToggleButton>
//                 <ToggleButton value="discharged_patient" onClick={() => setOnButtonShow(true)}>
//                   Discharged Patient
//                 </ToggleButton>
//               </ToggleButtonGroup>
//             }
//           >
//             <Grid container spacing={1} item px={1}>
//               {onButtonShow === false ? (
//                 <Grid item xs={12} sm={12}> rr
//                   <AutoCompleteRF
//                     name="registration"
//                     filterOptions={(options, params) => {
//                       const filtered = filterPatientOptions(options, params);

//                       const { inputValue } = params;
//                       if (inputValue !== "" && filtered.length === 0) {
//                         filtered.push({
//                           inputValue,
//                           SSN: `Add "${inputValue}"`,
//                         });
//                       }
//                       return filtered;
//                     }}
//                   //  isOptionEqualToValue={(option: Itop100Films, value: Itop100Films) => option.SSN === value.SSN}
//                     ApiPath={`${ApiBaseAddress}/api/FDS/GetPatientSearch`}
//                     getValueLabel={(option) => (typeof option === "string" ? option : option.patient_id)}
//                     getOptionLabel={(option) => (typeof option === "string" ? option : option.SSN)}
//                     renderOption={(propss, option) => {
//
//                       return (
//                         <AutocompleteOption {...propss} key={option.title} >
//                           <Grid container alignItems="center">
//                             <Grid item paddingRight={1}>
//                               <Avatar
//                                 sx={{
//                                   bgcolor: deepOrange[500],
//                                   width: 24,
//                                   height: 24,
//                                   fontSize: "14px",
//                                   paddingTop: "3px",
//                                   fontWeight: 500,
//                                 }}
//                               >
//                                 {option.Avtar}
//                               </Avatar>
//                             </Grid>
//                             <Grid item xs>
//                               <Typography variant="body2" sx={{ ...colorTealCss }} color="text.secondary">
//                                 {option.FullName}
//                               </Typography>
//                               <Stack sx={{ display: "flex", flexDirection: "row" }}>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary" sx={{ ...colorDangerCSS }}>
//                                     {option.SSN}
//                                   </Typography>
//                                 </Stack>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary">
//                                     | {option.Gender}
//                                   </Typography>
//                                 </Stack>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary">
//                                     , {option.Age}
//                                   </Typography>
//                                 </Stack>
//                               </Stack>

//                               {/* <Typography sx={{ ...colorDangerCSS }} fontSize={12} lineHeight={1} variant="caption">
//                             | {option.Gender},{option.Age}
//                           </Typography> */}
//                             </Grid>
//                           </Grid>
//                         </AutocompleteOption>
//                       );
//                     }}

//                     defaultValue={null}
//                   ></AutoCompleteRF>
//                 </Grid>
//               ) : (
//                 <Grid item xs={12} sm={6}> mm
//                   <AutoCompleteRF
//                     name="registration"
//                     filterOptions={(options, params) => {
//                       const filtered = filterPatientOptions(options, params);

//                       const { inputValue } = params;
//                       if (inputValue !== "" && filtered.length === 0) {
//                         filtered.push({
//                           inputValue,
//                           SSN: `Add "${inputValue}"`,
//                         });
//                       }
//                       return filtered;
//                     }}
//                     ApiPath={`${ApiBaseAddress}/api/FDS/GetPatientSearch`}
//                     getValueLabel={(option) => (typeof option === "string" ? option : option.patient_id)}
//                     getOptionLabel={(option) => (typeof option === "string" ? option : option.SSN)}
//                     renderOption={(props, option) => {
//                       return (
//                         <AutocompleteOption {...propss} key={option.title} >
//                           <Grid container alignItems="center">
//                             <Grid item paddingRight={1}>
//                               <Avatar
//                                 sx={{
//                                   bgcolor: deepOrange[500],
//                                   width: 24,
//                                   height: 24,
//                                   fontSize: "14px",
//                                   paddingTop: "3px",
//                                   fontWeight: 500,
//                                 }}
//                               >
//                                 {option.Avtar}
//                               </Avatar>
//                             </Grid>
//                             <Grid item xs>
//                               <Typography variant="body2" sx={{ ...colorTealCss }} color="text.secondary">
//                                 {option.FullName}
//                               </Typography>
//                               <Stack sx={{ display: "flex", flexDirection: "row" }}>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary" sx={{ ...colorDangerCSS }}>
//                                     {option.SSN}
//                                   </Typography>
//                                 </Stack>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary">
//                                     | {option.Gender}
//                                   </Typography>
//                                 </Stack>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary">
//                                     , {option.Age}
//                                   </Typography>
//                                 </Stack>
//                               </Stack>
//                               {/* <Typography sx={{ ...colorDangerCSS }} fontSize={12} lineHeight={1} variant="caption">
//               | {option.Gender},{option.Age}
//             </Typography> */}
//                             </Grid>
//                           </Grid>
//                         </AutocompleteOption>
//                       );
//                     }}

//                     defaultValue={null}
//                   ></AutoCompleteRF>
//                 </Grid>
//               )}

//               {onButtonShow === true ? (
//                 <Grid item xs={12} sm={6}> gg
//                   <AutoCompleteRF
//                     name="admission"
//                     filterOptions={(options, params) => {
//                       const filtered = filterPatientOptions(options, params);

//                       const { inputValue } = params;
//                       if (inputValue !== "" && filtered.length === 0) {
//                         filtered.push({
//                           inputValue,
//                           patient_admission_number: `Add "${inputValue}"`,
//                         });
//                       }
//                       return filtered;
//                     }}
//                     ApiPath={`${ApiBaseAddress}/api/FDS/GetPatientSearch`}
//                     getValueLabel={(option) => (typeof option === "string" ? option : option.patient_id)}
//                     getOptionLabel={(option) => (typeof option === "string" ? option : option.patient_admission_number)}
//                     renderOption={(props, option) => {
//                       return (
//                         <li {...props}>
//                           <Grid container alignItems="center">
//                             <Grid item paddingRight={1}>
//                               <Avatar
//                                 sx={{
//                                   bgcolor: deepOrange[500],
//                                   width: 24,
//                                   height: 24,
//                                   fontSize: "14px",
//                                   paddingTop: "3px",
//                                   fontWeight: 500,
//                                 }}
//                               >
//                                 {option.Avtar}
//                               </Avatar>
//                             </Grid>
//                             {/* <Divider flexItem orientation="vertical"></Divider> */}
//                             <Grid item xs>
//                               <Typography variant="body2" sx={{ ...colorTealCss }} color="text.secondary">
//                                 {option.FullName}
//                               </Typography>
//                               <Stack sx={{ display: "flex", flexDirection: "row" }}>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary" sx={{ ...colorDangerCSS }}>
//                                     {option.SSN}
//                                   </Typography>
//                                 </Stack>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary">
//                                     | {option.Gender}
//                                   </Typography>
//                                 </Stack>
//                                 <Stack>
//                                   <Typography variant="body2" color="text.secondary">
//                                     , {option.Age}
//                                   </Typography>
//                                 </Stack>
//                               </Stack>
//                               {/* <Typography sx={{ ...colorDangerCSS }} fontSize={12} lineHeight={1} variant="caption">
//                               | {option.Gender},{option.Age}
//                             </Typography> */}
//                             </Grid>
//                           </Grid>
//                         </li>
//                       );
//                     }}
//                     renderInput={(params) => (
//                       <TextField
//                         {...params}
//                         label="Search by Admission"
//                         margin="normal"
//                         sx={{
//                           "& .MuiOutlinedInput-root": { pr: "12px !important" },
//                         }}
//                         InputProps={{
//                           ...params.InputProps,
//                           endAdornment: (
//                             <InputAdornment position="end">
//                               <Tooltip title="Click to search">
//                                 <IconButton aria-label="toggle password visibility" edge="end"
//                                   onClick={() => handleOnAdvanceSelect(true)}
//                                 >

//                                 </IconButton>
//                               </Tooltip>
//                             </InputAdornment>
//                           ),
//                         }}
//                       />
//                     )}
//                     defaultValue={null}
//                   ></AutoCompleteRF>
//                 </Grid>
//               ) : (
//                 <React.Fragment></React.Fragment>
//               )}
//             </Grid>
//           </LayoutSet1>
//         </Box>
//         {/* {AdvanceSelectionProperty.isShowing && <AdvanceSearchPopupBox handleOnSelect={handleOnAdvanceSearchSelect}></AdvanceSearchPopupBox>} */}
//         {/* {SelectionProperty.isShowing && <PatientAdmissionAdvSearchBox></PatientAdmissionAdvSearchBox>} */}
//       </FormProvider>
//     </React.Fragment>
//   );
// };
// export default React.memo(PatientSearchSearchBox);
