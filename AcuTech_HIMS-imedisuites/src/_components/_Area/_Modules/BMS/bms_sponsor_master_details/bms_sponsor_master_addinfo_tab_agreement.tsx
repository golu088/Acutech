
"use client"
import DateTimePickerRF from '@acutech_lib/DateTimePickerRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { Grid, IconButton, Stack, Table, Tooltip, Typography } from '@mui/joy';
import * as React from 'react';
import { IProps } from './Ibms_sponsor_master_section';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { v4 as uuidv4 } from "uuid";
import { toast } from 'react-toastify';
import * as allVs from "@acutech_utils/validationSchema";
import { iconSize_15px } from '@acutech_appearance/iconSize';
import { Add } from '@mui/icons-material';
import { containerSpacing2CSS, CSSTableHeader1 } from '@acutech_appearance/customStyle';
import EditIcon from '@mui/icons-material/Edit';
import { GlobalDateTimeFormat, isParseDateFormatter, isParseISODate } from '@acutech_utils/appConstants';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import ColumnAT1 from '@acutech_lib/ColumnAT1';
import ColumnTH1 from '@acutech_lib/ColumnTH1';


type AddtionalFieldType = "AGGREMENT START DATE" | "AGGREMENT END DATE" | "AGGREMENT NEXT RENEUABLE DATE" | "AGGREMENT COPY" | "REMARK" | "STATUS"
export interface IaggrementList {
  reference_id: string | undefined,
  sponsor_agreement_id: number | undefined,
  dt_agreement_start_date_time: Date | object | null | string,
  dt_agreement_end_date_time: Date | object | null | string,
  dt_agreement_next_reneuable_date_time: Date | object | null | string,
  txt_agreement_copy_attach_file_path: string | undefined,
  txt_agreement_copy_attach_drive_file_id: number
  txt_remark: string | undefined,
  sponsor_reference_id: string | undefined,
  sponsor_id: number | undefined,
  swt_addinfo_status: boolean | undefined
}
const defaultValue: IaggrementList = {
  reference_id: uuidv4(),
  sponsor_agreement_id: 0,
  dt_agreement_start_date_time: null,
  dt_agreement_end_date_time: null,
  dt_agreement_next_reneuable_date_time: null,
  txt_agreement_copy_attach_file_path: '',
  txt_agreement_copy_attach_drive_file_id: 0,
  txt_remark: '',
  swt_addinfo_status: true,
  sponsor_reference_id: '',
  sponsor_id: 0,
  //sponsor_agreement_card__id: 0,
}
interface Iaggrement {
  btnUpdate: boolean;
  index: number
}
const BMS_sponsor_master_addinfo_tab_agreement = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const AgreemenColumnAT1ata: IaggrementList[] | undefined = props?.maggre?.json_bms_agreement;
  const columns = props?.tab_sponsor_addinfo_aggrement?.columns;
  console.log("AgreemenColumnAT1ata", AgreemenColumnAT1ata);

  const [stripe, setStripe] = React.useState("odd");

  const formMethods = useForm({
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
    setFocus,

    formState: { isValid: fromIsValid },

  } = formMethods;
  const starColumnAT1ate = watch("dt_agreement_start_date_time")
  console.log("starColumnAT1ate", starColumnAT1ate);

  const endDate = watch("dt_agreement_end_date_time")

  // to be change by sakshi
  const [list, setlist] = React.useState<IaggrementList[]>([]);
  const [btnvisible, setbtnvisible] = React.useState<Iaggrement>({
    btnUpdate: false,
    index: 0
  });

  React.useEffect(() => {
    if (AgreemenColumnAT1ata && AgreemenColumnAT1ata.length > 0) {
      setlist(AgreemenColumnAT1ata);
    } else {
      setlist([]);
    }
  }, [AgreemenColumnAT1ata]);


  const handelonaddclick = async () => {
    await handleSubmit(
      (param: IaggrementList) => {

        let pdata = getValues();
        list.push({
          reference_id: uuidv4(),
          sponsor_agreement_id: pdata.sponsor_agreement_id ?? 0,
          dt_agreement_start_date_time: pdata.dt_agreement_start_date_time,
          dt_agreement_end_date_time: pdata.dt_agreement_end_date_time,
          dt_agreement_next_reneuable_date_time: pdata.dt_agreement_next_reneuable_date_time,
          txt_agreement_copy_attach_file_path: pdata.txt_agreement_copy_attach_file_path,
          txt_remark: pdata.txt_remark,
          sponsor_reference_id: pdata.sponsor_reference_id,
          sponsor_id: pdata.sponsor_id,
          txt_agreement_copy_attach_drive_file_id: pdata.txt_agreement_copy_attach_drive_file_id,
          swt_addinfo_status: pdata.swt_addinfo_status
        });
        setlist((prev) => [...list]);
        reset()
      },
      (param: FieldErrors<IaggrementList>) => {

        const fieldError = Object.keys(param)[0] as unknown as IaggrementList;
        const eProperty = fieldError as unknown as keyof FieldErrors<IaggrementList>;
        toast.error(param[eProperty]?.message);
      }
    )();

  }
  const handleOnEdit = (index: number) => {
    const lisColumnAT1ata = list[index]
    reset({
      reference_id: lisColumnAT1ata.reference_id,
      sponsor_agreement_id: lisColumnAT1ata.sponsor_agreement_id,
      dt_agreement_start_date_time: isParseISODate(lisColumnAT1ata.dt_agreement_start_date_time as Date),
      // dt_agreement_start_date_time: lisColumnAT1ata.dt_agreement_start_date_time as Date,
      dt_agreement_end_date_time: isParseISODate(lisColumnAT1ata.dt_agreement_end_date_time as Date),
      // dt_agreement_end_date_time: lisColumnAT1ata.dt_agreement_end_date_time as Date,
      dt_agreement_next_reneuable_date_time: isParseISODate(lisColumnAT1ata.dt_agreement_next_reneuable_date_time as Date),
      // dt_agreement_next_reneuable_date_time: lisColumnAT1ata.dt_agreement_next_reneuable_date_time as Date,
      txt_agreement_copy_attach_file_path: lisColumnAT1ata.txt_agreement_copy_attach_file_path,
      txt_remark: lisColumnAT1ata.txt_remark,
      sponsor_id: lisColumnAT1ata.sponsor_id,
      sponsor_reference_id: lisColumnAT1ata.sponsor_reference_id,
      swt_addinfo_status: lisColumnAT1ata.swt_addinfo_status,
    })
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index
    })
  }
  const handleOnUpdate = () => {
    let Vdatalist = getValues();

    const selecColumnAT1ata = list.findIndex(x => x.reference_id === Vdatalist.reference_id)

    const vselecColumnAT1ata = list[selecColumnAT1ata];
    vselecColumnAT1ata.reference_id = Vdatalist.reference_id;
    vselecColumnAT1ata.sponsor_agreement_id = Vdatalist.sponsor_agreement_id,
      vselecColumnAT1ata.dt_agreement_start_date_time = Vdatalist.dt_agreement_start_date_time,
      vselecColumnAT1ata.dt_agreement_end_date_time = Vdatalist.dt_agreement_end_date_time,
      vselecColumnAT1ata.dt_agreement_next_reneuable_date_time = Vdatalist.dt_agreement_next_reneuable_date_time,
      vselecColumnAT1ata.txt_agreement_copy_attach_file_path = Vdatalist.txt_agreement_copy_attach_file_path,
      vselecColumnAT1ata.txt_remark = Vdatalist.txt_remark,
      vselecColumnAT1ata.sponsor_id = Vdatalist.sponsor_id,
      vselecColumnAT1ata.sponsor_reference_id = Vdatalist.sponsor_reference_id,
      vselecColumnAT1ata.swt_addinfo_status = Vdatalist.swt_addinfo_status,
      // vselecColumnAT1ata.txt_status = Vdatalist.swt_addinfo_status ? "Active" : "Inactive"
      setlist((prev) => [...list]);

    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0
    })
    reset({ ...defaultValue })
  }

  React.useImperativeHandle(ref, () => ({

    getData: async () => {
      return { isValidated: true, data: list }

    },
    clearAll: async () => {
      reset({ ...defaultValue });
      list.length = 0
    }

  }), [list]);


  const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
    const defaultReturn = undefined;
    switch (flag) {
      case "AGGREMENT START DATE": {
        return columns?.dt_agreement_start_date_time?.column_visibility &&
          columns?.dt_agreement_start_date_time?.column_validation_schema_name ? {
          ...allVs[columns?.dt_agreement_start_date_time.column_validation_schema_name as "vsCheckLength"]
            (columns?.dt_agreement_start_date_time?.column_display_name_1,
              columns?.dt_agreement_start_date_time?.column_not_null)
        } : defaultReturn
      }
      case "AGGREMENT END DATE": {
        return columns?.dt_agreement_end_date_time?.column_visibility &&
          columns?.dt_agreement_end_date_time?.column_validation_schema_name ? {
          ...allVs[columns?.dt_agreement_end_date_time.column_validation_schema_name as "vsCheckLength"]
            (columns?.dt_agreement_end_date_time?.column_display_name_1,
              columns?.dt_agreement_end_date_time?.column_not_null)
        } : defaultReturn
      }
      case "AGGREMENT NEXT RENEUABLE DATE": {
        return columns?.dt_agreement_next_reneuable_date_time?.column_visibility &&
          columns?.dt_agreement_next_reneuable_date_time?.column_validation_schema_name ? {
          ...allVs[columns?.dt_agreement_next_reneuable_date_time.column_validation_schema_name as "vsCheckLength"]
            (columns?.dt_agreement_next_reneuable_date_time?.column_display_name_1,
              columns?.dt_agreement_next_reneuable_date_time?.column_not_null)
        } : defaultReturn
      }
      case "AGGREMENT COPY": {
        return columns?.txt_agreement_copy_attachement?.column_visibility &&
          columns?.txt_agreement_copy_attachement?.column_validation_schema_name ? {
          ...allVs[columns?.txt_agreement_copy_attachement.column_validation_schema_name as "vsCheckLength"]
            (columns?.txt_agreement_copy_attachement?.column_display_name_1,
              columns?.txt_agreement_copy_attachement?.column_not_null)
        } : defaultReturn
      }
      case "REMARK": {
        return columns?.txt_remark?.column_visibility &&
          columns?.txt_remark?.column_validation_schema_name ? {
          ...allVs[columns?.txt_remark.column_validation_schema_name as "vsCheckLength"]
            (columns?.txt_remark?.column_display_name_1,
              columns?.txt_remark?.column_not_null)
        } : defaultReturn
      }
      case "STATUS": {
        return columns?.swt_addinfo_status?.column_visibility &&
          columns?.swt_addinfo_status?.column_validation_schema_name ? {
          ...allVs[columns?.swt_addinfo_status.column_validation_schema_name as "vsCheckLength"]
        } : defaultReturn
      }

    }

  }, [columns])

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.dt_agreement_start_date_time?.column_visibility && (
          <Grid sm={6} md={4} xs={12}
            sx={{ order: columns?.dt_agreement_start_date_time?.column_sequence_no }}>
            <DateTimePickerRF
              maxDate={endDate}
              maxTime={endDate}
              label={columns?.dt_agreement_start_date_time?.column_display_name_1}
              title={columns?.dt_agreement_start_date_time?.column_tool_tip ?? ''}
              name="dt_agreement_start_date_time"
              rules={fieldValidations("AGGREMENT START DATE")}
              isRequired={columns?.dt_agreement_start_date_time?.column_not_null}
              variant="outlined"
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            />
          </Grid>
        )}

        {columns?.dt_agreement_end_date_time?.column_visibility && (
          <Grid sm={6} md={4} xs={12}
            sx={{ order: columns?.dt_agreement_end_date_time?.column_sequence_no }}>
            <DateTimePickerRF
              minDate={starColumnAT1ate}
              minTime={starColumnAT1ate}
              label={columns?.dt_agreement_end_date_time?.column_display_name_1}
              title={columns?.dt_agreement_end_date_time?.column_tool_tip ?? ''}
              name="dt_agreement_end_date_time"
              rules={fieldValidations("AGGREMENT END DATE")}
              isRequired={columns?.dt_agreement_end_date_time?.column_not_null}
              variant="outlined"
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            />
          </Grid>
        )}

        {columns?.dt_agreement_next_reneuable_date_time?.column_visibility && (
          <Grid sm={6} md={4} xs={12}
            sx={{ order: columns?.dt_agreement_next_reneuable_date_time?.column_sequence_no }}>
            <DateTimePickerRF
              minDate={starColumnAT1ate}
              minTime={starColumnAT1ate}
              label={columns?.dt_agreement_next_reneuable_date_time?.column_display_name_1}
              title={columns?.dt_agreement_next_reneuable_date_time?.column_tool_tip ?? ''}
              name="dt_agreement_next_reneuable_date_time"
              rules={fieldValidations("AGGREMENT NEXT RENEUABLE DATE")}
              isRequired={columns?.dt_agreement_next_reneuable_date_time?.column_not_null}
              variant="outlined"
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            />
          </Grid>
        )}

        {columns?.txt_agreement_copy_attachement?.column_visibility && (
          <Grid sm={6} md={6} xs={12}
            sx={{ order: columns?.txt_agreement_copy_attachement?.column_sequence_no }}>
            <InputRF
              label={columns?.txt_agreement_copy_attachement?.column_display_name_1}
              title={columns?.txt_agreement_copy_attachement?.column_tool_tip ?? ''}
              name="txt_agreement_copy_attach_file_path"
              variant="outlined"
              autoComplete='off'
            />
          </Grid>
        )}
        {columns?.swt_addinfo_status?.column_visibility && (
          <Grid sm={6} md={6} xs={12}
            //sx={{ order: columns?.swt_addinfo_status?.column_sequence_no }}
            sx={{ order: columns?.txt_remark?.column_sequence_no }}
          >
            <Stack direction={'column'} display={'flex'}>
              <FormLabelAT >{columns?.swt_addinfo_status?.column_display_name_1}</FormLabelAT>
              <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                name="swt_addinfo_status"
                endDecorator={columns?.swt_addinfo_status?.column_display_name_2}
                startDecorator={columns?.swt_addinfo_status?.column_display_name_3}
              >
              </SwitchRF>
            </Stack>
          </Grid>
        )}
        {columns?.txt_remark?.column_visibility && (
          <Grid sm={11.5} md={11.5} xs={12}
            //sx={{ order: columns?.txt_remark?.column_sequence_no }}
            sx={{ order: columns?.swt_addinfo_status?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_remark?.column_display_name_1}
              title={columns?.txt_remark?.column_tool_tip ?? ''}
              name="txt_remark"
              rules={fieldValidations("REMARK")}
              isRequired={columns?.txt_remark?.column_not_null}
              variant="outlined"
            />
          </Grid>
        )}


        {btnvisible.btnUpdate ?
          <Grid xs={0.5} sm={0.5} md={0.5} sx={{
            paddingTop: "25px", order: columns?.btn_add?.column_sequence_no,

          }} >

            <Tooltip title={columns?.btn_add?.column_display_name_2}>
              <IconButton
                onClick={handleOnUpdate}
                size="sm"
                variant="soft"
                color="primary"
              >
                <SaveRoundedIcon sx={{ ...iconSize_15px }} />
              </IconButton>
            </Tooltip>
          </Grid>

          :

          <Grid xs={0.5} sm={0.5} md={0.5} sx={{ paddingTop: "25px", order: columns?.btn_add?.column_sequence_no }}  >

            <Tooltip title={columns?.btn_add?.column_tool_tip}>
              <IconButton
                onClick={handelonaddclick}
                size="sm"
                variant="soft"
                color="primary"
              >
                <Add sx={{ ...iconSize_15px }} />
              </IconButton>
            </Tooltip>
          </Grid>

        }
      </Grid>
      <Grid container sx={containerSpacing2CSS}>

        <Table
          className="list_table"
          size="sm"
          aria-label="striped table"
          stripe={"odd"}
          borderAxis="xBetween"
          sx={CSSTableHeader1}
        >
          <thead>
            <tr>
              {columns?.lbl_start_datetime?.column_visibility && (
                <ColumnTH1 sx={{ width: 70 }}>
                  {columns?.lbl_start_datetime?.column_display_name_1}
                </ColumnTH1>
              )}
              {columns?.lbl_end_datetime?.column_visibility && (
                <ColumnTH1 sx={{ width: 70 }}>
                  {columns?.lbl_end_datetime?.column_display_name_1}
                </ColumnTH1>
              )}
              {columns?.lbl_next_reneuable_datetime?.column_visibility && (
                <ColumnTH1 sx={{ width: 70 }}>
                  {columns?.lbl_next_reneuable_datetime?.column_display_name_1}
                </ColumnTH1>
              )}
              {columns?.lbl_aggrement_copy_attachment?.column_visibility && (
                <ColumnTH1 sx={{ width: 70 }}>
                  {columns?.lbl_aggrement_copy_attachment?.column_display_name_1}
                </ColumnTH1>
              )}
              {columns?.lbl_remark?.column_visibility && (
                <ColumnTH1 sx={{ width: 100 }}>
                  {columns?.lbl_remark?.column_display_name_1}
                </ColumnTH1>
              )}
              {columns?.lbl_status?.column_visibility && (
                <ColumnTH1 sx={{ width: 70 }}>
                  {columns?.lbl_status?.column_display_name_1}
                </ColumnTH1>
              )}
              {columns?.lbl_action?.column_visibility && (
                <ColumnTH1 sx={{ width: 35 }}>
                  {"Action"}
                </ColumnTH1>
              )}
            </tr>
          </thead>
          <tbody>
            {list?.map((item, index) => (
              <tr key={item?.reference_id}>
                <ColumnAT1 data-label={columns?.lbl_start_datetime?.column_display_name_1}>

                  {isParseDateFormatter(item?.dt_agreement_start_date_time as Date, GlobalDateTimeFormat())}

                </ColumnAT1>
                <ColumnAT1 data-label={columns?.lbl_end_datetime?.column_display_name_1}>

                  {isParseDateFormatter(item?.dt_agreement_end_date_time as Date, GlobalDateTimeFormat())}

                </ColumnAT1>
                <ColumnAT1 data-label={columns?.lbl_next_reneuable_datetime?.column_display_name_1}>
                  {isParseDateFormatter(item?.dt_agreement_next_reneuable_date_time as Date, GlobalDateTimeFormat())}

                </ColumnAT1>
                <ColumnAT1 data-label={columns?.lbl_aggrement_copy_attachment?.column_display_name_1}>

                  {item?.txt_agreement_copy_attach_file_path}

                </ColumnAT1>
                <ColumnAT1 data-label={columns?.lbl_remark?.column_display_name_1}>

                  {item?.txt_remark}

                </ColumnAT1>
                <ColumnAT1 data-label={columns?.lbl_status?.column_display_name_1}>

                  {item?.swt_addinfo_status ? "Active" : "Inactive"}

                </ColumnAT1>
                <ColumnAT1 data-label=''>

                  <Tooltip title={columns?.lbl_action?.column_tool_tip}>
                    <IconButton
                      sx={{
                        minHeight: "1.6rem",
                        width: "20px",
                      }}
                      onClick={() => handleOnEdit(index)}

                      variant="solid">
                      <EditIcon sx={{ ...iconSize_15px }} />
                    </IconButton>

                  </Tooltip>

                </ColumnAT1>

              </tr>
            ))}
          </tbody>
        </Table>
      </Grid>
    </FormProvider>
  )
}
export default React.memo(BMS_sponsor_master_addinfo_tab_agreement);
BMS_sponsor_master_addinfo_tab_agreement.displayName = "BMS_sponsor_master_addinfo_tab_agreement"