
import { FormProvider, useForm } from "react-hook-form";
import { Box, Divider, Grid, Option, Stack, Table, Typography, } from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import React from "react";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { ICultureFormTabDetails, IcultureAntibiotic } from "./IDms_test_components_culture_section";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import { containerSpacing2CSS, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import { ResetTv } from "@mui/icons-material";
import { ICommonPlayground, ISpecialIns } from "../dms_component_master/Idms_components_master";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import WarningIcon from "@mui/icons-material/Warning";
import { CircularProgress } from "@mui/material";
export interface ICulture {

  colonyCountDefaultValueWatch: string,
  liquidMedia: boolean,
  gramStrain: boolean,
  txtDescriptions: string,
  solidMedia: boolean,
  colonyCountWatch: boolean,
  txtSpecialInstructions: string,
  solidMediaDefaultValueWatch: string,
  organismDefaultValueWatch: string,
  liquidMediaDefaultValueWatch: string,
  reportTypeDefaultValueWatch: string,
  gramStainDefaultValueWatch: string,
  colonyCountLabelWatch: string,
  maxResultsCount: number | null,
  reportTypeLabelWatch: string,
  liquidMediaLabelWatch: string,
  solidMediaLabelWatch: string,
  organismLabelWatch: string,
  IsOrganism: boolean,
  gramStrainLabelWatch: string,
  reportMedia: boolean,
  gramStrainDefaultvalueWatch: string,
}
interface IProps {
  isPending: boolean
  filterGender: ICommonPlayground | undefined,
  specialInstruction: ISpecialIns | undefined
  tabIndex: number,
  tab_culture_preview?: ICultureFormTabDetails;
  cultureInputs?: ICulture | undefined;
  cultureAntibioticList?: IcultureAntibiotic[],
}
interface IDefaultValue {
  txt_remark: string,
  txt_description: string,
  textarea: string,
  txt_colony_count_default_value: string
  colonyCountDefaultValueWatch: string | undefined,
  ddl_solid_media_default_value_prw: string | undefined
  txt_discription: string | undefined,
  txt_special_instruction: string | undefined,
  ddl_is_organism_default_value_prw: string | undefined,
  ddl_liquid_media_default_value_prw: string | undefined,
  txt_report_media_default_value_prw: string | undefined,
  ddl_gram_strain_default_value_prw: string | undefined,
  txt_colony_count_default_value_prw: string | undefined,
  ddl_result_prw: string | null,
  restult_text_area: string | null
}
const Dms_test_components_culture_preview_segment = (
  {
    ref: headerRef,
    ...prop
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {

  const tab_culture_preview = prop?.tab_culture_preview;
  const columns = prop?.tab_culture_preview?.columns;
  const defaultValue: IDefaultValue = {
    txt_remark: "",
    txt_description: "",
    textarea: "",
    txt_colony_count_default_value: "",
    colonyCountDefaultValueWatch: " ",
    ddl_solid_media_default_value_prw: "",
    txt_discription: "",
    txt_special_instruction: "",
    ddl_is_organism_default_value_prw: "",
    ddl_liquid_media_default_value_prw: "",
    txt_report_media_default_value_prw: "",
    ddl_gram_strain_default_value_prw: "",
    txt_colony_count_default_value_prw: "",
    ddl_result_prw: "",
    restult_text_area: ""
  }
  const formMethods = useForm<IDefaultValue>({
    defaultValues: defaultValue,
  });
  const {
    watch,
    setValue,
    reset
  } = formMethods;
  const componentMasterStore = useComponentMasterSection();
  const getCultureTest = React.useMemo(
    () => componentMasterStore?.getCultureTest(),
    [componentMasterStore?.getCultureTest, prop?.tabIndex]
  )
  const getSpecialInstruction = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta()[Number(prop?.tabIndex)],
    [componentMasterStore?.getSpecialInstructionDta]
  )
    const getSpecial = React.useMemo(
        () => componentMasterStore?.getSpecialInstructionDta(),
        [componentMasterStore?.getSpecialInstructionDta]
      );
      const multipleGroupData = getCultureTest.map((x, index) => {
        return { ...x, ...getSpecial[index] };
      });
      const filter = prop?.filterGender;
      const filteredData = React.useMemo(() => {
        if (!multipleGroupData || !filter) return [];
  
        return multipleGroupData.filter((item) => {
          const genderMatch = String(item?.ddl_gender_codes)?.split(',').some((gender: string) =>
            filter?.ddl_gender_codes?.includes(gender)
          );
          const itemAgeFrom = parseInt(String(item?.txt_age_from ?? "0"));
          const itemAgeTo = parseInt(String(item?.txt_age_to ?? "0"));
          const filterAgeFrom = parseInt(filter.txt_age_from);
          const filterAgeTo = parseInt(filter.txt_age_to);
          const itemAgeFromStream = item.ddl_age_from_stream;
          const itemAgeToStream = item.ddl_age_to_stream;
          const filterAgeFromStream = filter.ddl_age_from_stream;
          const filterAgeToStream = filter.ddl_age_to_stream;
  
          const ageFromStreamMatch = itemAgeFromStream === filterAgeFromStream
          const ageToStreamMatch = itemAgeToStream === filterAgeToStream
          const isWithinFilterRange = itemAgeFrom >= filterAgeFrom && itemAgeTo === filterAgeTo
  
          return genderMatch && isWithinFilterRange && ageFromStreamMatch && ageToStreamMatch;
        });
      }, [prop.filterGender]);
      const vFilter = filteredData && filteredData[0]
      console.log("filteredData//", filteredData);
  const result_prw = watch("ddl_result_prw");
  console.log("culture1...", getSpecialInstruction);


  interface IResult {
    value: string,
    quick_code_set_id: number,
    quick_code_value_id: number,
    description: string
  }
  const { data: result } = useQuery({
    queryKey: ["resultKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("CULTURE_TEMPLATE_FORMAT", true, 5, 1);
    },
  })
  const { data: GramStrain } = useQuery({
    queryKey: ["strainKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("GRAM_STRAIN_DEFAULT_VALUE", true, 5, 1);
    },
  })
  const { data: organismIsolated } = useQuery({
    queryKey: ["organismIsolatedKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("ORGANISM_DEFAULT_VALUE", true, 5, 1);
    },
  })
  const { data: solidMedia } = useQuery({
    queryKey: ["solidMediaPrwKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("SOLID_MEDIA_DEFAULT_VALUE", true, 5, 1);
    },
  })
  const { data: liquidMedia } = useQuery({
    queryKey: ["liquidMediaKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("LIQUID_MEDIA_DEFAULT_VALUE", true, 5, 1);
    },
  })

   const [stripe, setStripe] = React.useState("odd");
  React.useEffect(() => {
    reset({
      txt_report_media_default_value_prw: vFilter?.report_type_default_value,
      ddl_gram_strain_default_value_prw: vFilter?.ddl_gram_stain_default_value,
      ddl_is_organism_default_value_prw: vFilter?.ddl_organism_default_value,
      ddl_solid_media_default_value_prw: vFilter?.ddl_solid_media_default_value,
      ddl_liquid_media_default_value_prw: vFilter?.ddl_liquid_media_default_value,
      txt_description: getSpecialInstruction?.txt_description_normal,
      textarea: getSpecialInstruction?.txt_special_instruction_label_normal,
    })
  }, [prop?.tabIndex])
  const ddl_result_prw = watch("ddl_result_prw")
  React.useEffect(() => (
    setValue("restult_text_area", ddl_result_prw)
  ), [ddl_result_prw])
  if(prop?.isPending){
return(
  <Stack sx={{display:"flex",justifyContent:"center",alignItems:"center",m:"auto"}}>
    <CircularProgress/>
  </Stack>
)
  }
  if (filteredData.length > 1||filteredData.length===0) {
    return (
      <Stack
        direction="column"
        spacing={0.5}
        sx={{
          justifyContent: "center",
          alignItems: "center",
          m:"auto"
        }}
      >
        <Typography
          sx={{
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            color: "#808080",
          }}
        >
          <WarningIcon sx={{ color: "#cc3300", marginRight: 1 }} />
          Unable to generate preview.
        </Typography>
        <Typography
          sx={{
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            color: "#8a8383",
          }}
        >
          Please check data for selected criteria.
        </Typography>
      </Stack>
      
    )
  }
  return (
    <FormProvider {...formMethods}>


      <Grid container={true} sx={{ ...containerSpacing2CSS }}
      >
        {Array(Number(vFilter?.ddl_max_count)).fill(1).map((item) => (
          <Grid key={item} container xs={12} sm={12}>
            <Grid xs={12} sm={6} sx={{ ...containerSpacing2CSS }}>
              {
                vFilter?.swt_is_colony_count && (
                  <InputRF readOnly name="txt_colony_count_default_value" placeholder={undefined} label={`${vFilter?.txt_colony_count_label}  ${vFilter?.txt_colony_count_default_value ? ">" : ""} ${vFilter?.txt_colony_count_default_value}`} >
                  </InputRF>
                )
              }
            </Grid>

            <Grid xs={12} sm={6} sx={{ ...containerSpacing2CSS }}>
              {
                vFilter?.swt_is_report_type && (
                  <InputRF readOnly name="txt_report_media_default_value_prw" label={vFilter?.txt_report_type_label} />


                )
              }
            </Grid>
            <Grid xs={12} sm={6} >
              {
                vFilter?.swt_is_gram_strain && (
                  <SelectRF name="ddl_gram_strain_default_value_prw" label={vFilter?.txt_gram_strain_label} >
                    {
                      GramStrain?.data?.map((item: IResult) => (
                        <Option value={item?.value} key={item?.quick_code_value_id}>{item?.value}</Option>
                      ))
                    }
                  </SelectRF>
                )
              }


            </Grid>
            <Grid xs={12} sm={6}  >
              {
                vFilter?.swt_is_organism && (
                  <SelectRF name="ddl_is_organism_default_value_prw" label={vFilter?.txt_organism_isolated_label} >
                    {
                      organismIsolated?.data?.map((item: IResult) => (
                        <Option value={item?.value} key={item?.quick_code_value_id}>{item?.value}</Option>
                      ))
                    }
                  </SelectRF>
                )
              }

            </Grid>
            <Grid xs={12} sm={6}  >
              {vFilter?.swt_is_solid_media == true && (

                <SelectRF name="ddl_solid_media_default_value_prw" label={vFilter?.txt_solid_media_label}>
                  {
                    solidMedia?.data?.map((item: IResult) => (
                      <Option value={item?.value} key={item?.quick_code_value_id} >{item?.value}</Option>
                    ))
                  }
                </SelectRF>
              )
              }
            </Grid>
            <Grid xs={12} sm={6}  >
              {
                vFilter?.swt_is_liquid_media == true && (
                  <SelectRF name="ddl_liquid_media_default_value_prw" label={vFilter?.txt_liquid_media_label}>
                    {
                      liquidMedia?.data?.map((item: IResult) => (
                        <Option value={item?.value} key={item?.quick_code_value_id}
                          sx={{ maxWidth: 170 }}>{item?.value}</Option>
                      ))
                    }
                  </SelectRF>

                )
              }
            </Grid>
            

            {
              (
                vFilter?.swt_is_liquid_media ||
                vFilter?.swt_is_solid_media ||
                vFilter?.swt_is_organism ||
                vFilter?.swt_is_organism ||
                vFilter?.swt_is_gram_strain ||
                vFilter?.swt_is_report_type ||
                vFilter?.swt_is_colony_count) && (
                <Grid xs={12} sm={12} >
                  <SelectRF name="ddl_result_prw" label={"Result"}

                  >
                    {
                      result?.data?.map((item: IResult) => (
                        <Option value={item.value} key={item.quick_code_value_id} sx={{ maxWidth: 390 }}>{item.value}</Option>
                      ))
                    }

                  </SelectRF>
                  <TextAreaRF
                    readOnly
                    label=""

                    name="restult_text_area" ></TextAreaRF>

                </Grid>
              )
            }

            <Grid xs={12} sm={12}>
              {vFilter?.json_culture_test_lines && vFilter?.json_culture_test_lines?.length > 0 && (
                <Box minWidth="230px" minHeight="270" maxHeight={"294px"} overflow="auto" >
                  <Table borderAxis={"bothBetween"} stickyHeader    stripe={stripe} sx={{
                     ...CSSTableHeader1,
                    '& thead th:nth-of-type(1)': { width: '60%' },
                    '& thead th:nth-of-type(2)': { width: '40%' },
                  }} size="sm">

                    <thead   >

                      <tr  >
                        <th >{"Antibiotic"}</th>
                        <th>{"Result"}</th>
                      </tr>
                    </thead>
                    <tbody >
                      {
                        vFilter?.json_culture_test_lines?.map((item, index) => {
                          return (
                            <tr key={item?.anti_medicine_list_id}  
                          
                            >
                              {
                                item?.anti_medicine_list_id && item?.anti_medicine_list_id > 0 && (
                                  <React.Fragment>
                                    <td>{item.anti_medicine_list_name}</td>
                                    <td>
                                      <SelectRF name='ddl_max_result'  ><Option value={1}></Option></SelectRF>
                                    </td>
                                  </React.Fragment>
                                )}


                            </tr>
                          )
                        })
                      }

                    </tbody>


                  </Table>
                </Box>
              )
              }
            </Grid>
          </Grid>))}
        <Grid container>
          {getSpecialInstruction.swt_instruction === true &&
            getSpecialInstruction.tgl_btn_note_type === "textbox" && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order: 4,
                }}
              >
                <InputRF
                  name="txt_description"
                  label={getSpecialInstruction?.txt_special_instruction_label_normal}
                ></InputRF>
              </Grid>
            )}
          {getSpecialInstruction.swt_instruction === true &&
            getSpecialInstruction.tgl_btn_note_type === "textarea" && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order: 4,
                }}
              >
                <TextAreaRF
                  name={"txt_description"}
                  minRows={4}
                  label={getSpecialInstruction?.txt_special_instruction_label_normal}
                ></TextAreaRF>
              </Grid>
            )}
          {getSpecialInstruction.swt_instruction === true &&
            getSpecialInstruction.tgl_btn_note_type === "editor" && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order: 4,
                }}
              >
                <CKEditorClientRF
                  label={getSpecialInstruction?.txt_special_instruction_label_normal}
                  name={"txt_description"}
                  placeholder={`${getSpecialInstruction?.txt_special_instruction_label_normal}`}
                  items={[
                    "fontFamily",
                    "|",
                    "fontSize",
                    "|",
                    "bold",
                    "|",
                    "italic",
                    "|",
                    "removeFormat",
                  ]}
                ></CKEditorClientRF>
              </Grid>
            )}
          {getSpecialInstruction?.swt_instruction === true &&
            getSpecialInstruction?.tgl_btn_note_type === "textbox" && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order: 5,
                }}
              >
                <InputRF name="txt_remark" label={"Remarks"}></InputRF>
              </Grid>
            )}
          {getSpecialInstruction?.swt_instruction === true &&
            getSpecialInstruction?.tgl_btn_note_type === "textarea" && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order: 5,
                }}
              >
                <TextAreaRF
                  name={"txt_remark"}
                  minRows={4}
                  label={"Remarks"}
                ></TextAreaRF>
              </Grid>
            )}
          {getSpecialInstruction?.swt_instruction === true &&
            getSpecialInstruction?.tgl_btn_note_type === "editor" && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order: 5,
                }}
              >
                <CKEditorClientRF
                  label={"Remarks"}
                  name={"txt_remark"}
                  title={"Remarks"}
                  placeholder={"Remarks"}
                  items={[
                    "fontFamily",
                    "|",
                    "fontSize",
                    "|",
                    "bold",
                    "|",
                    "italic",
                    "|",
                    "removeFormat",
                  ]}
                ></CKEditorClientRF>
              </Grid>
            )}
        </Grid>
<Divider></Divider>
      </Grid>



      

    </FormProvider >
  )
}
export default React.memo(Dms_test_components_culture_preview_segment);
Dms_test_components_culture_preview_segment.displayName = "Dms_test_components_culture_preview_segment"

