
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetCultureTestHeadersDetailsEP } from "@acutech_WEP_MASTER/DMS/dms_test_culture_headersWEP/dms_test_culture_headersWEP";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import * as allVs from '@acutech_utils/validationSchema';
import { AutocompleteOption, Grid, Option, Stack, Tooltip } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import ClickAwayListener from "react-click-away-listener";
import { FieldErrors, FormProvider, useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import { ICultureFormColumnDetails, ICultureHeader, IDefaultValue, IMaxResultCount, IResult, Itype, Itypeheader, defaultValue } from "./IDms_test_components_culture_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

type AdditionalFieldType = "CUTURETESTCOMPONENT" | "CODE" | "COLONYCOUNTLABEL" | "COLONYCOUNTDEFAULTVALUE" | "GRAMSTRAINLABEL" | "GRAMSTRAINDEFAULTVALUE" | "ORGANISMISOLATEDLABEL" | "ORGANISMISOLATEDDEFAULTVALUE" | "SOLIDMEDIALABEL" | "SOLIDMEDIADEFAULTVALUE" | "LIQUIDMEDIALABEL" | "LIQUIDMEDIADEFAULTVALUE" | "REPORTTYPELABEL" | "REPORTTYPEDEFAULTVALUE" | "MAXRESULTCOUNT" | "DESCRIPTIONS" | "SPECIALINSTRACTONS" | "TITLE";

interface IPropsHeader {
  tabIndex?: number
  CultureId?: number,
  tab_culture_test_headers?: ICultureFormColumnDetails | undefined;
  test_component_id: number | null | undefined;
  culture_test_header_id: number | null;
}
const Dms_culture_test_headers_segment = (
  {
    ref,
    ...props
  }: IPropsHeader & {
    ref: React.RefObject<unknown>;
  }
) => {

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
  const { data: solidMediadefault } = useQuery({
    queryKey: ["solidMediaKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("SOLID_MEDIA_DEFAULT_VALUE", true, 5, 1);
    },
  })
  const { data: liquidMediadefault } = useQuery({
    queryKey: ["liquidMediaKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("LIQUID_MEDIA_DEFAULT_VALUE", true, 5, 1);
    },
  })
  const { data: cultureMaxResultCount } = useQuery({
    queryKey: ["cultureMaxResultCountKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("CULTURE_MAX_COUNT", true, 5, 1);
    },
  })
  const tab_culture_test_headers = props?.tab_culture_test_headers;
  const columns = props?.tab_culture_test_headers;
  const formMethods = useForm<IDefaultValue>({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    register,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control

  } = formMethods;

  const componentMasterStore = useComponentMasterSection();
  const getCultureTestByIndex = React.useMemo(
    () => componentMasterStore?.getCultureTest()[Number(props?.tabIndex)],
    [componentMasterStore?.getCultureTest, props?.tabIndex]
  );
  const [disable, setDisable] = React.useState<boolean>(false)
  const isColonyCountWatch = watch("swt_is_colony_count");
  const isGramStrainWatch = watch("swt_is_gram_strain");
  const IsOrganismWatch = watch("swt_is_organism");
  const isSolidMediaWatch = watch("swt_is_solid_media");
  const isLiquidMediaWatch = watch("swt_is_liquid_media");
  const isReportMediaWatch = watch("swt_is_report_type");
  const isTestComponentWatch = watch("atc_test_component");

  const swtCultureType = watch("swt_culture_type");
  const maxResultsCount = watch("ddl_max_count");
  const {
    fields: title,
    append: addtitle,
    remove: removetitle,
    update: updatetitle,
  } = useFieldArray({
    control,
    name: "title",
  });
  // React.useEffect(() => {
  //   if(title?.length>=0){
  //   removetitle();
  //   Array(Number(maxResultsCount))?.fill(1).map((item, index) => {

  //     const field = {
  //       label: `sequence no title ${item + 1}`,
  //       value: `title ${index + 1}`,

  //     };
  //     addtitle(field)
  //   })
  // }
  // }, [maxResultsCount])
  // React.useEffect(() => {
  //   setValue("ddl_max_count", 1);
  // }, [])
 

  React.useEffect(() => {

    setFocus("txt_code")
  }, [])

  const swtStatus = watch("swt_status");

  React.useImperativeHandle(ref, () => ({

    getData: async () => {
      let isValidated = false;
      let params

      await handleSubmit
        (
          (param1: IDefaultValue) => {
            params = param1;
          },
          (param2: FieldErrors<IDefaultValue>) => {
            params = param2;
            isValidated = true
            const fieldError = Object.keys(param2)[0] as unknown as IDefaultValue;
            const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
            toast.error(param2[eProperty]?.message);
          }
        )()
      return { isValidated, params }
    },
    clearAll() {
      setFocus("txt_code")
      // return handleOnNew()
    }

  }));
  const handleOnNew = () => {
    reset({ ...defaultValue });
  }



  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const { data: GetCultureTestHeadersDetails } = useQuery({
    queryKey: ["headerDataDetailsKey", props?.culture_test_header_id, props?.test_component_id],
    queryFn: async () => {
      return await GetCultureTestHeadersDetailsEP(props?.culture_test_header_id, props?.test_component_id, true, SessionUser?.org_id, SessionUser?.installation_id);

    },
  })

  React.useEffect(() => {
    if (getCultureTestByIndex) {
      debugger;
      reset({
        title: getCultureTestByIndex?.title as { label: string; value: string }[] ?? [
          { label: "sequence no title 1", value: "title 1" }
        ] as { label: string; value: string }[],
        txt_code: (getCultureTestByIndex.txt_code)?.toString(),
        swt_is_colony_count: getCultureTestByIndex.swt_is_colony_count,
        txt_colony_count_label: getCultureTestByIndex.txt_colony_count_label,
        txt_colony_count_default_value: getCultureTestByIndex.txt_colony_count_default_value,
        swt_is_gram_strain: getCultureTestByIndex.swt_is_gram_strain,
        txt_gram_strain_label: getCultureTestByIndex.txt_gram_strain_label,
        ddl_gram_stain_default_value: getCultureTestByIndex.ddl_gram_stain_default_value,
        swt_is_organism: getCultureTestByIndex.swt_is_organism,
        txt_organism_isolated_label: getCultureTestByIndex.txt_organism_isolated_label,
        ddl_organism_default_value: getCultureTestByIndex.ddl_organism_default_value,
        swt_is_solid_media: getCultureTestByIndex.swt_is_solid_media,
        ddl_solid_media_default_value: getCultureTestByIndex.ddl_solid_media_default_value,
        txt_solid_media_label: getCultureTestByIndex?.txt_solid_media_label as string,
        swt_is_liquid_media: getCultureTestByIndex.swt_is_liquid_media,
        ddl_liquid_media_default_value: getCultureTestByIndex.ddl_liquid_media_default_value,
        txt_liquid_media_label: getCultureTestByIndex.txt_liquid_media_label,
        swt_is_report_type: getCultureTestByIndex.swt_is_report_type,
        report_type_default_value: getCultureTestByIndex.report_type_default_value,
        txt_report_type_label: getCultureTestByIndex.txt_report_type_label,
        txt_description: getCultureTestByIndex.txt_description,
        ddl_max_count: Number(getCultureTestByIndex?.ddl_max_count),
        swt_status: getCultureTestByIndex.swt_status,
        swt_culture_type: Boolean(getCultureTestByIndex?.swt_culture_type)

      })
    }
  }, [props?.tabIndex])
  React.useEffect(() => {
    if (title?.length >= 0) {
      removetitle();

      const count = Number(maxResultsCount);
      if (isNaN(count) || count < 0) return; 

      Array.from({ length: count }).forEach((_, index) => {
        const field = {
          label: `sequence no title ${index + 1}`,
          value: `title ${index + 1}`,
        };
        addtitle(field);
      });
    }
  }, [maxResultsCount]);


  const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {

    const defaultReturn = undefined;
    switch (Flag) {
      case "CUTURETESTCOMPONENT": {
        return columns?.atc_test_component?.column_visibility &&
          columns?.atc_test_component?.column_validation_schema_name ? {
          ...allVs[columns?.atc_test_component?.column_validation_schema_name as 'vsCheckAutoComplete']
            (columns?.atc_test_component?.column_display_name_1,
              columns?.atc_test_component?.column_not_null)

        } : defaultReturn;
      }
      case "CODE": {
        return columns?.txt_code?.column_visibility &&
          columns?.txt_code?.column_validation_schema_name ? {
          ...allVs[columns?.txt_code?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_code?.column_display_name_1,
              columns?.txt_code?.column_not_null)

        } : defaultReturn;
      }
      case 'COLONYCOUNTLABEL': {
        return columns?.txt_colony_count_label?.column_visibility &&
          columns?.txt_colony_count_label?.column_validation_schema_name ? {
          ...allVs[columns?.txt_colony_count_label?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_colony_count_label?.column_display_name_1,
              columns?.txt_colony_count_label?.column_not_null)

        } : defaultReturn;
      }
      case 'COLONYCOUNTDEFAULTVALUE': {
        return columns?.txt_colony_count_default_value?.column_visibility &&
          columns?.txt_colony_count_default_value?.column_validation_schema_name ? {
          ...allVs[columns?.txt_colony_count_default_value?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_colony_count_default_value?.column_display_name_1,
              columns?.txt_colony_count_default_value?.column_not_null)

        } : defaultReturn;
      }

      case 'GRAMSTRAINLABEL': {
        return columns?.txt_gram_strain_label?.column_visibility &&
          columns?.txt_gram_strain_label?.column_validation_schema_name ? {
          ...allVs[columns?.txt_gram_strain_label?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_gram_strain_label?.column_display_name_1,
              columns?.txt_gram_strain_label?.column_not_null)

        } : defaultReturn;
      }


      case 'ORGANISMISOLATEDLABEL': {
        return columns?.txt_organism_isolated_label?.column_visibility &&
          columns?.txt_organism_isolated_label?.column_validation_schema_name ? {
          ...allVs[columns?.txt_organism_isolated_label?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_organism_isolated_label?.column_display_name_1,
              columns?.txt_organism_isolated_label?.column_not_null)

        } : defaultReturn;
      }

      case 'SOLIDMEDIALABEL': {
        return columns?.txt_solid_media_label?.column_visibility &&
          columns?.txt_solid_media_label?.column_validation_schema_name ? {
          ...allVs[columns?.txt_solid_media_label?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_solid_media_label?.column_display_name_1,
              columns?.txt_solid_media_label?.column_not_null)

        } : defaultReturn;
      }

      case 'LIQUIDMEDIALABEL': {
        return columns?.txt_liquid_media_label?.column_visibility &&
          columns?.txt_liquid_media_label?.column_validation_schema_name ? {
          ...allVs[columns?.txt_liquid_media_label?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_liquid_media_label?.column_display_name_1,
              columns?.txt_liquid_media_label?.column_not_null)

        } : defaultReturn;
      }

      case 'REPORTTYPELABEL': {
        return columns?.txt_report_type_label?.column_visibility &&
          columns?.txt_report_type_label?.column_validation_schema_name ? {
          ...allVs[columns?.txt_report_type_label?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_report_type_label?.column_display_name_1,
              columns?.txt_report_type_label?.column_not_null)

        } : defaultReturn;
      }

      case 'MAXRESULTCOUNT': {
        return columns?.ddl_max_count?.column_visibility &&
          columns?.ddl_max_count?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_max_count?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_max_count?.column_display_name_1,
              columns?.ddl_max_count?.column_not_null)

        } : defaultReturn;
      }
      case 'DESCRIPTIONS': {
        return columns?.txt_description?.column_visibility &&
          columns?.txt_description?.column_validation_schema_name ? {
          ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_description?.column_display_name_1,
              columns?.txt_description?.column_not_null)

        } : defaultReturn;
      }
      case 'SPECIALINSTRACTONS': {
        return columns?.txt_special_instructions?.column_visibility &&
          columns?.txt_special_instructions?.column_validation_schema_name ? {
          ...allVs[columns?.txt_special_instructions?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_special_instructions?.column_display_name_1,
              columns?.txt_special_instructions?.column_not_null)

        } : defaultReturn;
      }
      case 'TITLE': {
        return columns?.txt_title?.column_visibility &&
          columns?.txt_title?.column_validation_schema_name ? {
          ...allVs[columns?.txt_title?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_title?.column_display_name_1,
              columns?.txt_title?.column_not_null)

        } : defaultReturn;
      }

    }
  }, [columns]);

  const handleOneClickAway = () => {
    React.startTransition(async () => {
      const vValues = getValues();

      componentMasterStore.updateCultureTest(props?.tabIndex as number, vValues);
    });

  }
  console.log("CultureTestData...", props?.test_component_id)
  React.useEffect(() => {
    if (props?.test_component_id && props?.test_component_id === 0) {
      setDisable(true)
      setValue("swt_culture_type", true)
    }
  }, [props?.test_component_id])
  return (
    <ClickAwayListener onClickAway={handleOneClickAway}>
      <FormProvider {...formMethods}>
        {/* <LayoutSet1 title={tab_culture_test_headers?.tab_display_name_1} > */}
        <Grid container
          sx={{ ...containerSpacing2CSS, order: columns?.atc_test_component?.column_sequence_no, }}
        >

          {
            columns?.txt_code?.column_visibility && (
              <Grid xs={12} sm={12} order={columns?.txt_code?.column_sequence_no}>
                <InputRF

                  title={columns?.txt_code?.column_tool_tip ?? 'Code'}
                  rules={fieldValidations("CODE")}
                  isRequired={columns?.txt_code?.column_not_null}
                  label={columns?.txt_code?.column_display_name_1} name={"txt_code"} />
              </Grid>
            )
          }
          {columns?.swt_is_colony_count?.column_visibility && (
            <Grid xs={4} sm={3} md={3} order={columns?.swt_is_colony_count?.column_sequence_no}
            >
              <FormLabelAT sx={{ whiteSpace: "nowrap" }} >{columns?.swt_is_colony_count?.column_display_name_1}</FormLabelAT >
            </Grid>
          )}
          {columns?.swtColonyCount?.column_visibility && (
            <Grid xs={4} sm={2} md={2} order={columns?.swt_is_colony_count?.column_sequence_no}
            >
              <SwitchRF name="swt_is_colony_count" size="sm" ></SwitchRF>
            </Grid>
          )}


          {
            columns?.txt_colony_count_label?.column_visibility && (
              <Grid xs={6} sm={4} order={columns?.txt_colony_count_label?.column_sequence_no}
              >
                {isColonyCountWatch && (

                  <InputRF
                    isRequired={columns?.txt_colony_count_label?.column_not_null}
                    title={columns?.txt_colony_count_label?.column_tool_tip ?? "Colony Count Label"}
                    rules={fieldValidations("COLONYCOUNTLABEL")}
                    label={columns?.txt_colony_count_label?.column_display_name_1}
                    name={"txt_colony_count_label"}
                  />

                )}
              </Grid>
            )
          }


          {
            columns?.txt_colony_count_default_value?.column_visibility && (
              <Grid xs={6} sm={3} order={columns?.txt_colony_count_default_value?.column_sequence_no}

              >
                {isColonyCountWatch && (

                  <InputRF
                    isRequired={columns?.txt_colony_count_default_value?.column_not_null}

                    title={columns?.txt_colony_count_default_value?.column_tool_tip ?? "colony count defautl value"}
                    rules={fieldValidations("COLONYCOUNTDEFAULTVALUE")}
                    label={columns?.txt_colony_count_default_value?.column_display_name_1}
                    name={"txt_colony_count_default_value"}
                  />

                )}
              </Grid>
            )
          }
          {
            columns?.swt_is_report_type?.column_visibility && (
              <Grid xs={4} sm={3} order={columns?.swt_is_report_type?.column_sequence_no} >
                <FormLabelAT>{columns?.swt_is_report_type?.column_display_name_1}</FormLabelAT>
              </Grid>
            )
          }

          {
            columns?.swtReportType?.column_visibility && (
              <Grid xs={4} sm={2} order={columns?.swtReportType?.column_sequence_no} >
                <SwitchRF size="sm" name="swt_is_report_type"></SwitchRF>
              </Grid>
            )
          }



          {
            columns?.txt_report_type_label?.column_visibility && (
              <Grid xs={6} sm={4} order={columns?.txt_report_type_label?.column_sequence_no} >
                {isReportMediaWatch && (

                  <InputRF
                    title={columns?.txt_report_type_label?.column_tool_tip ?? "report type label"}
                    isRequired={columns?.txt_report_type_label?.column_not_null}
                    rules={fieldValidations("REPORTTYPELABEL")}
                    label={columns?.txt_report_type_label?.column_display_name_1}
                    name={"txt_report_type_label"}
                  />

                )}
              </Grid>
            )
          }



          {columns?.txt_report_type_default_value?.column_visibility && (
            <Grid xs={6} sm={3} order={columns?.txt_report_type_default_value?.column_sequence_no}>
              {isReportMediaWatch && (

                <InputRF
                  title={columns?.txt_report_type_default_value?.column_tool_tip ?? " report type default value"}
                  rules={fieldValidations("REPORTTYPEDEFAULTVALUE")}
                  isRequired={columns?.txt_report_type_default_value?.column_not_null}
                  label={columns?.txt_report_type_default_value?.column_display_name_1}
                  name={"report_type_default_value"}
                />

              )}
            </Grid>
          )}


          {
            columns?.swt_is_gram_strain?.column_visibility && (
              <Grid xs={4} sm={3} order={columns?.swt_is_gram_strain?.column_sequence_no}>
                <FormLabelAT>{columns?.swt_is_gram_strain?.column_display_name_1}</FormLabelAT>
              </Grid>
            )
          }
          {
            columns?.swtGramStrain?.column_visibility && (
              <Grid xs={4} sm={2} order={columns?.swtGramStrain?.column_sequence_no} >
                <SwitchRF size="sm" name="swt_is_gram_strain"></SwitchRF>
              </Grid>
            )
          }
          {
            columns?.txt_gram_strain_label?.column_visibility && (
              <Grid xs={6} sm={4} order={columns?.txt_gram_strain_label?.column_sequence_no}>
                {isGramStrainWatch && (

                  <InputRF

                    title={columns?.txt_gram_strain_label?.column_tool_tip ?? " Gram strain label"}
                    rules={fieldValidations("GRAMSTRAINLABEL")}
                    isRequired={columns?.txt_gram_strain_label?.column_not_null}

                    label={columns?.txt_gram_strain_label?.column_display_name_1}

                    name={"txt_gram_strain_label"}
                  ></InputRF>

                )}

              </Grid>
            )
          }

          {
            columns?.ddl_gram_stain_default_value?.column_visibility && (

              <Grid xs={6} sm={3} order={columns?.ddl_gram_stain_default_value?.column_sequence_no}>
                {isGramStrainWatch && (


                  <SelectRF title={columns?.ddl_gram_stain_default_value?.column_tool_tip ?? "gram strain default value"}
                    rules={fieldValidations("GRAMSTRAINDEFAULTVALUE")}
                    isRequired={columns?.ddl_gram_stain_default_value?.column_not_null}
                    label={columns?.ddl_gram_stain_default_value?.column_display_name_1}
                    name={"ddl_gram_stain_default_value"}>
                    {
                      GramStrain?.data?.map((item: IResult) => (
                        <Option value={item?.value} key={item?.quick_code_value_id}>{item?.value}</Option>
                      ))
                    }
                  </SelectRF>

                )}
              </Grid>
            )
          }
          {
            columns?.swt_is_organism?.column_visibility && (
              <Tooltip title="Is Organism Isolated">
                <Grid xs={4} sm={3} order={columns?.swt_is_organism?.column_sequence_no} >
                  <FormLabelAT sx={{ whiteSpace: "nowrap" }}>{columns?.swt_is_organism?.column_display_name_1} </FormLabelAT>
                </Grid>
              </Tooltip>
            )
          }
          {
            columns?.swtOrganismIsolated?.column_visibility && (
              <Grid xs={4} sm={2} order={columns?.swtOrganismIsolated?.column_sequence_no}>
                <SwitchRF size="sm" name="swt_is_organism"></SwitchRF>
              </Grid>
            )
          }

          {
            columns?.txt_organism_isolated_label?.column_visibility && (
              <Grid xs={6} sm={4} order={columns?.txt_organism_isolated_label?.column_sequence_no}>
                {IsOrganismWatch && (

                  <InputRF


                    title={columns?.txt_organism_isolated_label?.column_tool_tip ?? "organism isolated label"}
                    rules={fieldValidations("ORGANISMISOLATEDLABEL")}
                    isRequired={columns?.txt_organism_isolated_label?.column_not_null}
                    label={columns?.txt_organism_isolated_label?.column_display_name_1}
                    name={"txt_organism_isolated_label"}
                  />

                )}
              </Grid>
            )
          }

          {
            columns?.ddl_organism_default_value?.column_visibility && (

              <Grid xs={6} sm={3} order={columns?.ddl_organism_default_value?.column_sequence_no}>
                {IsOrganismWatch && (

                  <SelectRF name="ddl_organism_default_value" label={columns?.ddl_organism_default_value?.column_display_name_1}
                    isRequired={columns?.ddl_organism_default_value?.column_not_null}
                  >
                    {
                      organismIsolated?.data?.map((item: IResult) => (
                        <Option value={item?.value} key={item?.quick_code_value_id}>{item?.value}</Option>
                      ))
                    }
                  </SelectRF>
                )}
              </Grid>
            )
          }

          {
            columns?.swt_is_solid_media?.column_visibility && (
              <Grid xs={4} sm={3} order={columns?.swt_is_solid_media?.column_sequence_no}>
                <FormLabelAT>{columns?.swt_is_solid_media?.column_display_name_1}</FormLabelAT>
              </Grid>
            )
          }
          {
            columns?.swtSolidMedia?.column_visibility && (
              <Grid xs={4} sm={2} order={columns?.swtSolidMedia?.column_sequence_no} >
                <SwitchRF size="sm" name="swt_is_solid_media"></SwitchRF>
              </Grid>
            )
          }

          {
            columns?.txt_solid_media_label?.column_visibility && (
              <Grid xs={6} sm={4} order={columns?.txt_solid_media_label?.column_sequence_no}>
                {isSolidMediaWatch && (
                  <React.Fragment>
                    <InputRF

                      title={columns?.txt_solid_media_label?.column_tool_tip ?? " solid media lable"}
                      rules={fieldValidations("SOLIDMEDIALABEL")}
                      isRequired={columns?.txt_solid_media_label?.column_not_null}
                      label={columns?.txt_solid_media_label?.column_display_name_1}
                      name={"txt_solid_media_label"}
                    />
                  </React.Fragment>
                )}
              </Grid>
            )
          }
          {
            columns?.ddl_solid_media_default_value?.column_visibility && (

              <Grid xs={6} sm={3} order={columns?.ddl_solid_media_default_value?.column_sequence_no} >
                {isSolidMediaWatch && (
                  <SelectRF name={"ddl_solid_media_default_value"} label={columns?.ddl_solid_media_default_value?.column_display_name_1}
                    isRequired={columns?.ddl_solid_media_default_value?.column_not_null}
                  >
                    {
                      solidMediadefault?.data?.map((item: IResult) => (
                        <Option value={item?.value} key={item?.quick_code_value_id} >{item?.value}</Option>
                      ))
                    }
                  </SelectRF>
                )}
              </Grid>
            )
          }

          {
            columns?.swt_is_liquid_media?.column_visibility && (
              <Grid xs={4} sm={3} order={columns?.swt_is_liquid_media?.column_sequence_no}>
                <FormLabelAT>{columns?.swt_is_liquid_media?.column_display_name_1}</FormLabelAT>
              </Grid>
            )
          }

          {
            columns?.swtLiquidMedia?.column_visibility && (
              <Grid xs={4} sm={2} order={columns?.swtLiquidMedia?.column_sequence_no}>
                <SwitchRF size="sm" name="swt_is_liquid_media"></SwitchRF>
              </Grid>
            )
          }

          {
            columns?.txt_liquid_media_label?.column_visibility && (
              <Grid xs={6} sm={4} order={columns?.txt_liquid_media_label?.column_sequence_no}>
                {isLiquidMediaWatch && (

                  <InputRF

                    title={columns?.txt_liquid_media_label?.column_tool_tip ?? "liquid media label"}
                    rules={fieldValidations("LIQUIDMEDIALABEL")}
                    isRequired={columns?.txt_liquid_media_label?.column_not_null}
                    label={columns?.txt_liquid_media_label?.column_display_name_1}
                    name={"txt_liquid_media_label"}
                  />

                )}
              </Grid>
            )
          }

          {
            (columns?.ddl_liquid_media_default_value?.column_visibility) && (

              <Grid xs={6} sm={3} order={columns?.ddl_liquid_media_default_value?.column_sequence_no}  >
                {
                  isLiquidMediaWatch && (
                    <SelectRF name={"ddl_liquid_media_default_value"}
                      isRequired={columns?.ddl_liquid_media_default_value?.column_not_null}
                      label={columns?.ddl_liquid_media_default_value?.column_display_name_1}>
                      {
                        liquidMediadefault?.data?.map((item: IResult) => (
                          <Option value={item?.value} key={item?.quick_code_value_id} sx={{ maxWidth: 252 }}>{item?.value}</Option>
                        ))
                      }
                    </SelectRF>
                  )
                }
              </Grid>
            )
          }





          {
            columns?.swt_culture_type?.column_visibility && (
              <Grid xs={4} sm={3} order={columns?.swt_culture_type?.column_sequence_no} >
                <FormLabelAT>{columns?.swt_culture_type?.column_display_name_1}</FormLabelAT>
              </Grid>
            )
          }

          {
            columns?.swtCultureType?.column_visibility && (
              <Grid xs={4} sm={2} order={columns?.swtCultureType?.column_sequence_no} sx={{ display: "flex", justifyContent: "center" }}>
                <SwitchRF size="sm" name="swt_culture_type" disabled={true} startDecorator={columns?.swt_culture_type?.column_display_name_2} endDecorator={columns?.swt_culture_type?.column_display_name_3}></SwitchRF>
              </Grid>
            )
          }
          {
            columns?.ddl_max_count?.column_visibility && (
              <Grid xs={4} sm={4} order={columns?.ddl_max_count?.column_sequence_no} sx={{ display: "flex", justifyContent: "center", alignSelf: "center", gap: 1 }}>
                {swtCultureType && (<FormLabelAT>{columns?.ddl_max_count?.column_display_name_1} </FormLabelAT>)}
                {swtCultureType && (
                  <SelectRF

                    rules={fieldValidations("MAXRESULTCOUNT")}
                    isRequired={columns?.ddl_max_count?.column_not_null}
                    name='ddl_max_count'   >
                    {
                      cultureMaxResultCount && cultureMaxResultCount?.data.map((item: IMaxResultCount) => (
                        <Option value={Number(item.value)} key={item.quick_code_value_id} >{item.description}</Option>
                      ))
                    }



                  </SelectRF>
                )}
              </Grid>
            )
          }

          {
            columns?.swt_status?.column_visibility && (
              <Grid xs={12} sm={3} md={3} order={columns?.swt_status?.column_sequence_no} sx={{ display: { xs: "flex", justifyContent: "start" } }}  >
                <Stack direction={"column"}
                >

                  <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT >
                  <SwitchRF size="sm" name="swt_status" startDecorator="Inactive" endDecorator="Active"></SwitchRF>
                </Stack>

              </Grid>
            )
          }
          {
            title && title?.map((x, index: number) => {
              return (
                <Grid key={index} xs={12} sm={4} md={4} order={columns?.txt_title?.column_sequence_no} >
                  <InputRF rules={fieldValidations("TITLE")} isRequired={columns?.txt_title?.column_not_null} autoComplete="off" name={`title[${index}].value`} label={`Sequence No Title ${index + 1}`}></InputRF>
                </Grid>
              )
            })

          }


        </Grid>
        {/* </LayoutSet1> */}
      </FormProvider >
    </ClickAwayListener>

  );
}
export default React.memo(Dms_culture_test_headers_segment);
Dms_culture_test_headers_segment.displayName = "Dms_culture_test_headers_segment"