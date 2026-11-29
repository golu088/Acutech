"use client"
import DateTimePickerRF from '@acutech_lib/DateTimePickerRF'
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import SelectRF from '@acutech_lib/SelectRF'
import SwitchRF from '@acutech_lib/SwitchRF'
import { Box, Button, Grid, IconButton, Option, Stack, Table, Tooltip, Typography } from '@mui/joy'
import * as React from 'react'
import { IDiscountRule, IProps } from './Ibms_sponsor_master_section'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { GetDepartmentGroupsEP } from '@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB'
import { GetDepartmentsEP } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB'
import { GetDiscountCodesEP } from '@acutech_WEP_GLOBAL/BMS/bms_discount_codesWEB/bms_discount_codesWEB'
import { IDiscountRules, useSponsorSection } from './bms_sponsor_master_section_store'
import { toast } from 'react-toastify'
import { containerSpacing2CSS, CSSTableHeader1 } from '@acutech_appearance/customStyle'
import Loader2 from '../../../../_Layouts/Loader2'
import * as allVs from "@acutech_utils/validationSchema"
import ClickAwayListener from 'react-click-away-listener'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import AddIcon from '@mui/icons-material/Add'
import { iconSize_15px, iconSize_16px } from '@acutech_appearance/iconSize'
import { v4 as uuidv4 } from "uuid";
import EditIcon from '@mui/icons-material/Edit';
import { GlobalDateTimeFormat, isParseDateFormatter, isParseISODate } from '@acutech_utils/appConstants'
import ColumnTH1 from '@acutech_lib/ColumnTH1'
import ColumnAT1 from '@acutech_lib/ColumnAT1'

type AddtionalFieldType = "DEPARTMENT_GROUP" | "DEPARTMENT" | "DISCOUNT_CODE_IPD" | "DISCOUNT_CODE_OPD" | "EFFECT_DATE_FORM" | "EFFECT_DATE_TO"
interface IDiscount {
  btnUpdate: boolean;
  index: number;
}
const BMS_sponsor_master_location_tab_discountrule_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const defaultValue: IDiscountRule = {
    reference_id: '',
    ddl_department_group_id: 0,
    ddl_department_id: [],
    ddl_discount_code_ipd_id: 0,
    ddl_discount_code_opd_id: 0,
    dt_effect_date_from: null,
    dt_effect_date_to: null,
    swt_discountrule_status: true,
    sponsor_discount_id: 0,
    sponsor_reference_id: '',
    sponsor_id: 0,
    location_reference_id: '',
    department_group_name: '',
    department_name: '',
    discount_code_name_ipd: '',
    discount_code_name_opd: '',
  }

  const sponsorSectionstore = useSponsorSection();
  const mDiscountListFromStore = React.useMemo(() =>
    sponsorSectionstore.getDiscountRuleList(props.locationData?.reference_id as string),
    [sponsorSectionstore.getDiscountRuleList(props.locationData?.reference_id as string), props.locationData?.reference_id, props.cIndex])
  const columns = props?.tab_sponsor_location_discountrule?.columns;
  const pIndex = props?.pIndex;
  const [btnvisible, setbtnvisible] = React.useState<IDiscount>({
    btnUpdate: false,
    index: 0
  });
  const [stripe, setStripe] = React.useState("odd");
  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const cReferenceId = watch("location_reference_id");
  const cruleReferenceId = watch("reference_id");
  const startDate = watch("dt_effect_date_from")
  const endDate = watch("dt_effect_date_to")


  const { data: DepartmentGroup } = useQuery({
    queryKey: ['DepartmentGroupKey'],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(0, true, 5, 1)
    },
  })
  const departmentgroupWatch = watch("ddl_department_group_id");
  const departmentgroupID = departmentgroupWatch ? Number(departmentgroupWatch) : 0;

  const { data: Departments } = useQuery({
    queryKey: ['DepartmentsKey', departmentgroupID],
    queryFn: async () => {
      return await GetDepartmentsEP(departmentgroupID, 1, true, 5, 1)
    },
  })
  //console.log('Departments', Departments);

  const { data: DiscountCodeIPD } = useQuery({
    queryKey: ['DiscountCodeIPDKey'],
    queryFn: async () => {
      return await GetDiscountCodesEP(null, true, 5, 1)
    },
  })

  const { data: DiscountCodeOPD } = useQuery({
    queryKey: ['DiscountCodeOPDKey'],
    queryFn: async () => {
      return await GetDiscountCodesEP(null, true, 5, 1)
    },
  })

  // React.useImperativeHandle(ref, () => ({
  //   getData: async () => {
  //     var param = { data: defaultValue, isValidated: false };
  //     await handleSubmit(
  //       (param1: IDiscountRule) => {
  //         param = {
  //           data: param1,
  //           isValidated: true
  //         }
  //       },
  //       (param: FieldErrors<IDiscountRule>) => {
  //         const fieldError = Object.keys(param)[0] as unknown as IDiscountRule;
  //         const eProperty = fieldError as unknown as keyof FieldErrors<IDiscountRule>;
  //         toast.error(param[eProperty]?.message);
  //       }
  //     )();
  //     return param;
  //   },
  //   clearAll: async () => {
  //     reset({ ...defaultValue });
  //   }

  // }), [props.handleOnTabChange]);
  const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
    const defaultReturn = undefined;
    switch (flag) {
      case "DEPARTMENT_GROUP": {
        return columns?.ddl_department_group_id?.column_visibility &&
          columns?.ddl_department_group_id?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_department_group_id.column_validation_schema_name as "vsCheckLength"]

            (columns?.ddl_department_group_id?.column_display_name_1,
              columns?.ddl_department_group_id?.column_not_null)
        } : defaultReturn
      }
      case "DEPARTMENT": {
        return columns?.ddl_department_id?.column_visibility &&
          columns?.ddl_department_id?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_department_id.column_validation_schema_name as "vsCheckLength"]
            (columns?.ddl_department_id?.column_display_name_1,
              columns?.ddl_department_id?.column_not_null)
        } : defaultReturn
      }
      case "DISCOUNT_CODE_IPD": {
        return columns?.ddl_discount_code_ipd_id?.column_visibility &&
          columns?.ddl_discount_code_ipd_id?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_discount_code_ipd_id.column_validation_schema_name as "vsCheckLength"]
            (columns?.ddl_discount_code_ipd_id?.column_display_name_1,
              columns?.ddl_discount_code_ipd_id?.column_not_null)
        } : defaultReturn
      }
      case "DISCOUNT_CODE_OPD": {
        return columns?.ddl_discount_code_opd_id?.column_visibility &&
          columns?.ddl_discount_code_opd_id?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_discount_code_opd_id.column_validation_schema_name as "vsCheckLength"]
            (columns?.ddl_discount_code_opd_id?.column_display_name_1,
              columns?.ddl_discount_code_opd_id?.column_not_null)
        } : defaultReturn
      }
      case "EFFECT_DATE_FORM": {
        return columns?.dt_effect_date_from?.column_visibility &&
          columns?.dt_effect_date_from?.column_validation_schema_name ? {
          ...allVs[columns?.dt_effect_date_from.column_validation_schema_name as "vsCheckLength"]
            (columns?.dt_effect_date_from?.column_display_name_1,
              columns?.dt_effect_date_from?.column_not_null)
        } : defaultReturn
      }
      case "EFFECT_DATE_TO": {
        return columns?.dt_effect_date_to?.column_visibility &&
          columns?.dt_effect_date_to?.column_validation_schema_name ? {
          ...allVs[columns?.dt_effect_date_to.column_validation_schema_name as "vsCheckLength"]
            (columns?.dt_effect_date_to?.column_display_name_1,
              columns?.dt_effect_date_to?.column_not_null)
        } : defaultReturn
      }
    }

  }, [columns]);

  React.useEffect(() => {
    if (props.locationData && props.locationData.reference_id) {
      const storeLocationTab = sponsorSectionstore.getDiscountlocation(Number(props.pIndex));
      if (storeLocationTab) {
        setFocus("ddl_department_group_id")
        reset({ ...storeLocationTab as IDiscountRule })
      }
    }
  }, [props.locationData?.reference_id, props.cIndex]);

  const handleOnNewContactClick = () => {
    reset({ ...defaultValue })
  };
  const handelonaddclick = async () => {
    await handleSubmit(
      (param1: IDiscountRule) => {
        debugger;
        let Vdatacard = param1;
        const vListForFinal = Vdatacard.ddl_department_id && Vdatacard.ddl_department_id.map((mDept_Id: number, index) => {

          return {

            ddl_department_group_id: Vdatacard.ddl_department_group_id ?? 0,
            ddl_department_id: mDept_Id ?? 0,
            ddl_discount_code_ipd_id: Vdatacard.ddl_discount_code_ipd_id ?? 0,
            ddl_discount_code_opd_id: Vdatacard.ddl_discount_code_opd_id ?? 0,
            dt_effect_date_from: Vdatacard.dt_effect_date_from ?? '',
            dt_effect_date_to: Vdatacard.dt_effect_date_to ?? '',
            swt_discountrule_status: Vdatacard.swt_discountrule_status ?? true,
            txt_status: Vdatacard.swt_discountrule_status ? "Active" : "Inactive",
            sponsor_discount_id: Vdatacard.sponsor_discount_id ?? 0,
            sponsor_id: Vdatacard.sponsor_id ?? 0,
            location_reference_id: Vdatacard.location_reference_id ?? '',
            sponsor_reference_id: Vdatacard.sponsor_reference_id ?? '',
            department_group_name: getDepartmentGroupName(Vdatacard.ddl_department_group_id as number) ?? '',
            department_name: getDepartmentNames(mDept_Id) ?? '',
            discount_code_name_ipd: getDiscountCodeIPDDescription(Vdatacard.ddl_discount_code_ipd_id as number) ?? '',
            discount_code_name_opd: getDiscountCodeOPDDescription(Vdatacard.ddl_discount_code_opd_id as number) ?? ''
          }
        });


        sponsorSectionstore.addjson_bms_discount_rule(Number(pIndex), vListForFinal as unknown as IDiscountRule[]);
        reset({ ...defaultValue });
      },
      (param: FieldErrors<IDiscountRule>) => {
        const fieldError = Object.keys(param)[0] as unknown as IDiscountRule;
        const eProperty = fieldError as unknown as keyof FieldErrors<IDiscountRule>;
        toast.error(param[eProperty]?.message);
      }
    )();

  }

  const handleOnCard = (index: number) => {
    debugger;

    const Vdatacard = (mDiscountListFromStore !== null) ? mDiscountListFromStore[index] : defaultValue
    reset({
      reference_id: Vdatacard.reference_id,
      sponsor_reference_id: Vdatacard.sponsor_reference_id,
      location_reference_id: Vdatacard.location_reference_id,
      sponsor_id: Vdatacard.sponsor_id as number,
      ddl_department_group_id: Vdatacard.ddl_department_group_id,
      ddl_department_id: Vdatacard.ddl_department_id as number[],
      ddl_discount_code_ipd_id: Vdatacard.ddl_discount_code_ipd_id,
      ddl_discount_code_opd_id: Vdatacard.ddl_discount_code_opd_id,
      dt_effect_date_from: isParseISODate(Vdatacard.dt_effect_date_from as Date),
      dt_effect_date_to: isParseISODate(Vdatacard.dt_effect_date_to as Date),
      swt_discountrule_status: Vdatacard.swt_discountrule_status,
      sponsor_discount_id: Vdatacard.sponsor_discount_id,
      department_group_name: getDepartmentGroupName(Vdatacard.ddl_department_group_id as number),
      department_name: getDepartmentNames(Vdatacard.ddl_department_id as number[] | number),
      discount_code_name_ipd: getDiscountCodeIPDDescription(Vdatacard.ddl_discount_code_ipd_id as number),
      discount_code_name_opd: getDiscountCodeOPDDescription(Vdatacard.ddl_discount_code_opd_id as number),
    })
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index
    })

  }
  const handleOnUpdate = () => {
    let Vdatalist = getValues();
    Vdatalist.department_group_name = getDepartmentGroupName(Vdatalist?.ddl_department_group_id as number);
    Vdatalist.department_name = getDepartmentNames(Vdatalist?.ddl_department_id as number[]);
    Vdatalist.discount_code_name_ipd = getDiscountCodeIPDDescription(Vdatalist.ddl_discount_code_ipd_id as number);
    Vdatalist.discount_code_name_opd = getDiscountCodeOPDDescription(Vdatalist.ddl_discount_code_opd_id as number);
    sponsorSectionstore.setjson_bms_discount_rule(props.locationData?.reference_id as string, Vdatalist.reference_id as string, Vdatalist as IDiscountRules);
    setbtnvisible({
      ...btnvisible,
      btnUpdate: false,
      index: 0
    })
    reset({ ...defaultValue });
  }


  //  throw new Error('Oh no! Something went wrong.', {
  //       cause: "www",


  //   })
  //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  // Helper function to get the display name from ID
  const getDepartmentGroupName = (id: number) => DepartmentGroup?.data?.find((group: { department_group_id: number }) => group.department_group_id === id)?.department_group_name || '';
  const getDepartmentNames = (ids: number[] | number) => Departments?.data?.find((dept: { department_id: number }) => dept.department_id === ids)?.department_name || '';
  // const getDepartmentNames = (ids: number[] | number) => {
  //   const department = Array.isArray(ids)
  //     ? ids.map(id => {
  //       const dept = Departments?.data?.find((dept: { department_id: number }) => dept.department_id === Number(id));
  //       console.log("test", `ID: ${id}, Department: ${dept ? dept.department_name : 'Not Found'}`);


  //       return dept?.department_name || '';
  //     })
  //     : Departments?.data?.find((dept: { department_id: number }) => dept.department_id === Number(ids));

  //   const departmentName = Array.isArray(ids) ? department : department?.department_name || '';
  //   console.log("test", `ID: ${ids}, Department: ${departmentName || 'Not Found'}`);

  //   return departmentName;
  // };
  const getDiscountCodeIPDDescription = (id: number) => DiscountCodeIPD?.data?.find((code: { discount_code_id: number }) => code.discount_code_id === id)?.discount_code_description || '';
  const getDiscountCodeOPDDescription = (id: number) => DiscountCodeOPD?.data?.find((code: { discount_code_id: number }) => code.discount_code_id === id)?.discount_code_description || '';
  return (
    <FormProvider {...formMethods}>
      <Loader2
        sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }}
        msg={`Loading ${props.locationData?.txt_location}'s data ..`}>
      </Loader2>
      <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
        {columns?.ddl_department_group_id?.column_visibility && (
          <Grid sm={12} md={12} xs={12}
            sx={{ order: columns?.ddl_department_group_id?.column_sequence_no }}>
            <SelectRF
              isRequired={columns?.ddl_department_group_id?.column_not_null}
              rules={fieldValidations("DEPARTMENT_GROUP")}
              label={columns?.ddl_department_group_id?.column_display_name_1}
              title={columns?.ddl_department_group_id?.column_tool_tip ?? ''}
              name="ddl_department_group_id"
              variant="outlined">
              {
                DepartmentGroup?.data?.map((data: { department_group_id: number, department_group_name: string }) =>
                  <Option key={data.department_group_id} value={data.department_group_id}>{data.department_group_name}</Option>
                )
              }
            </SelectRF>

          </Grid >
        )}

        {columns?.ddl_department_id?.column_visibility && (
          <Grid sm={12} md={12} xs={12}
            sx={{ order: columns?.ddl_department_id?.column_sequence_no }}>
            <SelectRF
              isRequired={columns?.ddl_department_id?.column_not_null}
              rules={fieldValidations("DEPARTMENT")}
              label={columns?.ddl_department_id?.column_display_name_1}
              title={columns?.ddl_department_id?.column_tool_tip ?? ''}
              name="ddl_department_id"
              variant="outlined"
              // multiple
              multiple={cruleReferenceId ? false : true}
            >
              {
                Departments?.data?.map((data: { department_id: number, department_name: string }) =>
                  <Option key={data.department_id} value={data.department_id}>{data.department_name}</Option>
                )
              }
            </SelectRF>

          </Grid >
        )}

        {columns?.ddl_discount_code_ipd_id?.column_visibility && (
          <Grid sm={12} md={6} xs={12}
            sx={{ order: columns?.ddl_discount_code_ipd_id?.column_sequence_no }}>
            <SelectRF
              isRequired={columns?.ddl_discount_code_ipd_id?.column_not_null}
              rules={fieldValidations("DISCOUNT_CODE_IPD")}
              label={columns?.ddl_discount_code_ipd_id?.column_display_name_1}
              title={columns?.ddl_discount_code_ipd_id?.column_tool_tip ?? ''}
              name="ddl_discount_code_ipd_id"
              variant="outlined">
              {
                DiscountCodeIPD?.data?.map((data: { discount_code_id: number, discount_code_description: string }) =>
                  <Option key={data.discount_code_id} value={data.discount_code_id}>{data.discount_code_description}</Option>
                )
              }
            </SelectRF>

          </Grid >
        )}
        {columns?.ddl_discount_code_opd_id?.column_visibility && (
          <Grid sm={12} md={6} xs={12}
            sx={{ order: columns?.ddl_discount_code_opd_id?.column_sequence_no }}>
            <SelectRF
              isRequired={columns?.ddl_discount_code_opd_id?.column_not_null}
              rules={fieldValidations("DISCOUNT_CODE_OPD")}
              label={columns?.ddl_discount_code_opd_id?.column_display_name_1}
              title={columns?.ddl_discount_code_opd_id?.column_tool_tip ?? ''}
              name="ddl_discount_code_opd_id"
              variant="outlined">
              {
                DiscountCodeOPD?.data?.map((data: { discount_code_id: number, discount_code_description: string }) =>
                  <Option key={data.discount_code_id} value={data.discount_code_id}>{data.discount_code_description}</Option>
                )
              }
            </SelectRF>

          </Grid >
        )}

        {columns?.dt_effect_date_from?.column_visibility && (
          <Grid sm={12} md={4} xs={12}
            sx={{ order: columns?.dt_effect_date_from?.column_sequence_no }}>
            <DateTimePickerRF
              maxDate={endDate}
              maxTime={endDate}
              label={columns?.dt_effect_date_from?.column_display_name_1}
              title={columns?.dt_effect_date_from?.column_tool_tip ?? ''}
              name="dt_effect_date_from"
              variant="outlined"
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            />
          </Grid >
        )}

        {columns?.dt_effect_date_to?.column_visibility && (
          <Grid sm={12} md={4} xs={12}
            sx={{ order: columns?.dt_effect_date_to?.column_sequence_no }}>
            <DateTimePickerRF
              minDate={startDate}
              minTime={startDate}
              label={columns?.dt_effect_date_to?.column_display_name_1}
              title={columns?.dt_effect_date_to?.column_tool_tip ?? ''}
              name="dt_effect_date_to"
              variant="outlined"
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            />
          </Grid >
        )}


        {columns?.swt_discountrule_status?.column_visibility && (
          <Grid sm={12} md={4} xs={12}
            sx={{ order: columns?.swt_discountrule_status?.column_sequence_no }}>
            <Stack direction={'column'} display={'flex'}>
              <FormLabelAT >{columns?.swt_discountrule_status?.column_display_name_1}</FormLabelAT>
              <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                name="swt_discountrule_status"
                endDecorator={columns?.swt_discountrule_status?.column_display_name_2}
                startDecorator={columns?.swt_discountrule_status?.column_display_name_3}
              >
              </SwitchRF>
            </Stack>

          </Grid>
        )}
        <Grid sm={12} md={12} xs={12} sx={{ order: columns?.swt_discountrule_status?.column_sequence_no }}>
          <Stack
            direction="row"
          >
            <Grid sm={6} sx={{ display: "flex", justifyContent: "flex-start" }}>
              <Button
                onClick={handleOnNewContactClick}
                variant="soft" size="sm"
                startDecorator={<AddIcon sx={{ ...iconSize_16px }}
                ></AddIcon>}
              >
                Add New
              </Button>
            </Grid>

            <Grid sm={6} sx={{ display: "flex", justifyContent: "flex-end" }}>
              {cReferenceId ?
                <Button variant="soft"
                  onClick={handleOnUpdate}
                  size="sm"
                  startDecorator={<SaveRoundedIcon sx={{ ...iconSize_16px }}></SaveRoundedIcon>}
                >
                  Update
                </Button>
                :
                <Button
                  onClick={handelonaddclick}
                  variant="soft" size="sm"
                  startDecorator={<AddIcon sx={{ ...iconSize_16px }}
                  ></AddIcon>}
                >
                  Add
                </Button>
              }
            </Grid>
          </Stack>
        </Grid>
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
              {/* {columns?.lbl_start_datetime?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Department Group"}
              </ColumnTH1>
              {/* )} */}
              {/* {columns?.lbl_end_datetime?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Department"}
              </ColumnTH1>
              {/* )}
            {columns?.lbl_next_reneuable_datetime?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Discount Code(IPD)"}
              </ColumnTH1>
              {/* )}
            {columns?.lbl_aggrement_copy_attachment?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Discount Code(OPD)"}
              </ColumnTH1>
              {/* )}
            {columns?.lbl_remark?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Date From"}
              </ColumnTH1>
              {/* )}
            {columns?.lbl_status?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Date To"}
              </ColumnTH1>
              {/* )}
            {columns?.lbl_action?.column_visibility && ( */}
              <ColumnTH1 sx={{ width: 70 }}>
                {"Status"}
              </ColumnTH1>
              <ColumnTH1 sx={{ width: 35 }}>
                {"Action"}
              </ColumnTH1>
              {/* )} */}
            </tr>
          </thead>
          <tbody>
            {mDiscountListFromStore && mDiscountListFromStore.map((cItem, index) =>
              <tr key={cItem?.sponsor_discount_id} >
                <ColumnAT1 data-label="Department Group">
                  {cItem.department_group_name}
                </ColumnAT1>
                <ColumnAT1 data-label="Department">

                  {cItem.department_name}

                </ColumnAT1>
                <ColumnAT1 data-label="Discount Code(IPD)">
                  {cItem.discount_code_name_ipd}
                </ColumnAT1>
                <ColumnAT1 data-label="Discount Code(OPD)">
                  {cItem.discount_code_name_opd}
                </ColumnAT1>
                <ColumnAT1 data-label="Date From">


                  {isParseDateFormatter(cItem.dt_effect_date_from as Date, GlobalDateTimeFormat())}

                </ColumnAT1>
                <ColumnAT1 data-label="Date To">

                  {isParseDateFormatter(cItem.dt_effect_date_to as Date, GlobalDateTimeFormat())}

                </ColumnAT1>
                <ColumnAT1 data-label="Status">

                  {cItem.swt_discountrule_status ? "Active" : "Inactive"}

                </ColumnAT1>
                <ColumnAT1 data-label='Action'>

                  <Tooltip title="edit">
                    <IconButton
                      sx={{
                        minHeight: "1.6rem",
                        width: "20px",
                      }}
                      onClick={() => handleOnCard(index)}

                      variant="solid">
                      <EditIcon sx={{ ...iconSize_15px }} />
                    </IconButton>
                  </Tooltip>

                </ColumnAT1>

              </tr>
            )}
          </tbody>
        </Table>
      </Grid>
    </FormProvider >
  )
}
export default React.memo(BMS_sponsor_master_location_tab_discountrule_segment)
BMS_sponsor_master_location_tab_discountrule_segment.displayName = "BMS_sponsor_master_location_tab_discountrule_segment"