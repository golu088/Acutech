import * as React from "react";
import { Button, Divider, Grid, IconButton, Option, Sheet, Stack, Table, Tooltip, Typography } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import AddIcon from '@mui/icons-material/Add';
import { iconSize_16px } from "@acutech_appearance/iconSize";
import SelectRF from "@acutech_lib/SelectRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { IDefaultValue, IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { button2CSS, containerSpacing2CSS, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { toast } from "react-toastify";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import "@acutech_appearance/responsive_tabel.css";
import * as allVs from "@acutech_utils/validationSchema";
import { GlobalDateFormat, GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import EditIcon from "@mui/icons-material/Edit";
import { v4 as uuidv4 } from "uuid";

import { format, parse } from "date-fns";
type AdditionalFieldType = "UOM" | "EFFECTIVE_FROM" |"EFFECTIVE_TO"

  interface Isetup {
    btnUpdate: boolean;
    index: number;
    reference_id:string;
  }
interface  Iprops{

    handleGetUOMSeteupList?: (vPatientData: any) => void;
    tab_uom_setup:IRegistrationFormTabDetails | undefined;
    uomList:IDefaultValue[]
    uom_group_id:number
    uom_id:number
    product_family:string
    itemId:number
}
    
    const  IMS_items_master_form_uom_setup_segment=(
      {
        ref,
        ...props
      }: Iprops & {
        ref: React.RefObject<unknown>;
      }
    ) => {
        const [uomList, setuomList] = React.useState<IDefaultValue[]>([]);
        const [stripe, setStripe] = React.useState("odd");

      
        const [btnvisible, setbtnvisible] = React.useState<Isetup>({
            btnUpdate: false,
            index: 0,
            reference_id:""
            
          });
        const [segmentProperties, setSegmentProperty] = React.useState({
          isAdd: false,
     
  
      });
      console.log("segmentProperties",segmentProperties)

        const columns=props?.tab_uom_setup?.columns
        const defaultValue: IDefaultValue = {
            ddl_setup_uom_id:0,
            swt_is_saleable_uom:false,
            swt_is_purchasable_uom:false,
            swt_is_primary_uom:false,
            swt_is_conversion_allowed_uom:false,
            swt_uom_status:true,
            txt_setup_uom:'',
            dt_effective_date_from:null,
            dt_effective_date_to:null,
             reference_id: '',
             ims_item_uom_id:null
       
        }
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
        
            formState: { isValid: fromIsValid },
        } = formMethods;
        const {
            isLoading: isUomLoading,
            error: uomError,
            data: uomLists,
            isFetching: isuomFetching,
            refetch:uomsetref
        } = useQuery({
            queryKey: ["UOMSet",props?.uom_group_id],
    
            queryFn: async () => {
                return await GetUomEP("",props?.uom_group_id ?? 0);
            },
        });

        const validateUomBusinessRules = (uomList: any[], toast: any): boolean => {
  const activeUoms = uomList.filter(
    (x) => x.swt_uom_status === true || x.status === "Active"
  );

  /* ---------------------------
     RULE 1: Max 2 Active
  ---------------------------- */
  if (activeUoms.length > 2) {
    toast.error("Maximum two Active UOM setups allowed");
    return false;
  }

  /* ---------------------------
     RULE 2: Primary validation
  ---------------------------- */
  const primaryTrue = activeUoms.filter(
    (x) => x.swt_is_primary_uom === true
  ).length;

  const primaryFalse = activeUoms.filter(
    (x) => x.swt_is_primary_uom === false
  ).length;

  if (primaryTrue > 1) {
    toast.error("Only one Active Primary UOM is allowed");
    return false;
  }

  if (primaryFalse > 1) {
    toast.error("Only one Active Non-Primary UOM is allowed");
    return false;
  }

  /* ---------------------------
     RULE 3: Date validation
  ---------------------------- */
  for (let i = 0; i < activeUoms.length; i++) {
    const aFrom = new Date(activeUoms[i].dt_effective_date_from);
    const aTo = activeUoms[i].dt_effective_date_to
      ? new Date(activeUoms[i].dt_effective_date_to)
      : null;

    // From must be less than To
    if (aTo && aFrom >= aTo) {
      toast.error("Effective From must be earlier than Effective To");
      return false;
    }

    for (let j = i + 1; j < activeUoms.length; j++) {
      const bFrom = new Date(activeUoms[j].dt_effective_date_from);
      const bTo = activeUoms[j].dt_effective_date_to
        ? new Date(activeUoms[j].dt_effective_date_to)
        : null;

      // const overlap =
      //   aFrom <= (bTo ?? new Date("9999-12-31")) &&
      //   bFrom <= (aTo ?? new Date("9999-12-31"));

      // if (overlap) {
      //   toast.error("Effective date range overlap is not allowed");
      //   return false;
      // }
    }
  }

  return true;
};



        React.useImperativeHandle(ref, () => ({
     
          getData: async (value: boolean) => {

             // const vvdata=value
              let isValidated=true;
  
              let params: any = defaultValue;
             
            
              await handleSubmit(
                
                  (param: any) => {
                       if (!validateUomBusinessRules(uomList, toast)) {
      isValidated = false;
      return;
    }
                    params = {   uomList: uomList 
                  };
                  },
                  // (param: FieldErrors<IDefaultValue>) => {
                  //    // setshouldFocusErrors(value)
                  //      //  if(value){
                  //     isValidated=false;
                  //     const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
                  //     const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
                   
                  //     toast.error(param[eProperty]?.message);
                  //    // }
                      
                  // }
              )();
              return {isValidated,params};
          },
          clearAll: async () => {
              reset({ ...defaultValue });
              uomList.length=0

                  setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
      reference_id:""
    });
          }
  
      }));


      const handleduplicate=()=>{
        const Vuom=getValues();
        // const Vcheck = uomList?.find(
        //   (x: any) => x.ddl_setup_uom_id ===Vuom?.ddl_setup_uom_id && x.dt_effective_date_from===Vuom?.dt_effective_date_from);
        let isValidated=true;

        const Vcheck = uomList?.find(
          (x: any) => 
            x.ddl_setup_uom_id === Vuom?.ddl_setup_uom_id && 
            x.dt_effective_date_from !== null && Vuom?.dt_effective_date_to !== null && Vuom?.dt_effective_date_from &&
            (
              (x.dt_effective_date_from <= Vuom?.dt_effective_date_from && x.dt_effective_date_to >= Vuom?.dt_effective_date_from) ||
              (x.dt_effective_date_from <= Vuom?.dt_effective_date_to && x.dt_effective_date_to >= Vuom?.dt_effective_date_to)
            )
        );
        if(Vcheck!=undefined){
          isValidated=false

        }
        return isValidated

      }
        const handleOnAutoAddclick= () =>{
        setSegmentProperty((prev) => ({ ...prev,"isAdd":true}))
        let isValidated1
       // const vatat=handleOnAddValidation()


       handleSubmit(
 

        (param: IDefaultValue) => {
          
          const Vuom=getValues();
                    if (!validateUomBusinessRules(uomList, toast)) {
      isValidated1= false;
      return;
    }
           
        const validate= handleduplicate()
         if(validate===false){
          toast.error( `Duplicate entry found for UOM  ${Vuom?.txt_setup_uom} with effective date range . Please enter different dates.`);
          // from ${Vuom?.dt_effective_date_from} to ${Vuom?.dt_effective_date_to}
         return
        }
       
  
            uomList.push({
              reference_id: uuidv4(),
                 txt_setup_uom:Vuom?.txt_setup_uom,
                ddl_setup_uom_id:Vuom.ddl_setup_uom_id,
                swt_is_saleable_uom:Vuom.swt_is_saleable_uom,
                swt_is_purchasable_uom:Vuom.swt_is_purchasable_uom,
                swt_is_primary_uom:Vuom.swt_is_primary_uom,
                swt_is_conversion_allowed_uom:Vuom.swt_is_conversion_allowed_uom,
                swt_uom_status:Vuom.swt_uom_status,
                dt_effective_date_from:Vuom?.dt_effective_date_from,
                dt_effective_date_to:Vuom?.dt_effective_date_to,
                ims_item_uom_id:Vuom?.ims_item_uom_id
              
    });
   // setuomList((prev) => [...uomList]);
    if (props?.handleGetUOMSeteupList) {
    props?.handleGetUOMSeteupList({ 
        txt_setup_uom:Vuom?.txt_setup_uom,
        ddl_setup_uom_id:Vuom.ddl_setup_uom_id,
                swt_is_saleable_uom:Vuom.swt_is_saleable_uom,
                swt_is_purchasable_uom:Vuom.swt_is_purchasable_uom,
                swt_is_primary_uom:Vuom.swt_is_primary_uom,
                swt_is_conversion_allowed_uom:Vuom.swt_is_conversion_allowed_uom,
                swt_uom_status:Vuom.swt_uom_status,
    });
  }
  reset({...defaultValue})
  setSegmentProperty((prev) => ({ ...prev, "isAdd": false }))
        
},
        (param: FieldErrors<IDefaultValue>) => {
  
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
          const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
          toast.error(param[eProperty]?.message);
          setSegmentProperty((prev) => ({ ...prev, "isAdd": false }))
           
        },
        
  
            
      )();
    
//setSegmentProperty((prev) => ({ ...prev, "isAdd": false }))
      }
      
      const handleOnAddclick= () =>{
       
        setSegmentProperty((prev) => ({ ...prev,"isAdd":true}))
       // const vatat=handleOnAddValidation()
       let isValidated1


       handleSubmit(

        (param: IDefaultValue) => {
                              if (!validateUomBusinessRules(uomList, toast)) {
      isValidated1= false;
      return;
    }
          const Vuom=getValues();
           
        const validate= handleduplicate()
         if(validate===false){
          toast.error( `Duplicate entry found for UOM  ${Vuom?.txt_setup_uom} with effective date range . Please enter different dates.`);
          // from ${Vuom?.dt_effective_date_from} to ${Vuom?.dt_effective_date_to}
         return
        }
       
  
            uomList.push({
              reference_id: uuidv4(),
                 txt_setup_uom:Vuom?.txt_setup_uom,
                ddl_setup_uom_id:Vuom.ddl_setup_uom_id,
                swt_is_saleable_uom:Vuom.swt_is_saleable_uom,
                swt_is_purchasable_uom:Vuom.swt_is_purchasable_uom,
                swt_is_primary_uom:Vuom.swt_is_primary_uom,
                swt_is_conversion_allowed_uom:Vuom.swt_is_conversion_allowed_uom,
                swt_uom_status:Vuom.swt_uom_status,
                dt_effective_date_from:Vuom?.dt_effective_date_from,
                dt_effective_date_to:Vuom?.dt_effective_date_to,
                ims_item_uom_id:Vuom?.ims_item_uom_id
              
    });
   // setuomList((prev) => [...uomList]);
    if (props?.handleGetUOMSeteupList) {
    props?.handleGetUOMSeteupList({ 
        txt_setup_uom:Vuom?.txt_setup_uom,
        ddl_setup_uom_id:Vuom.ddl_setup_uom_id,
                swt_is_saleable_uom:Vuom.swt_is_saleable_uom,
                swt_is_purchasable_uom:Vuom.swt_is_purchasable_uom,
                swt_is_primary_uom:Vuom.swt_is_primary_uom,
                swt_is_conversion_allowed_uom:Vuom.swt_is_conversion_allowed_uom,
                swt_uom_status:Vuom.swt_uom_status,
    });
  }
  reset({...defaultValue})
  setSegmentProperty((prev) => ({ ...prev, "isAdd": false }))
        
},
        (param: FieldErrors<IDefaultValue>) => {
  
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
          const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
          toast.error(param[eProperty]?.message);
          setSegmentProperty((prev) => ({ ...prev, "isAdd": false }))
           
        },
        
  
            
      )();
    
//setSegmentProperty((prev) => ({ ...prev, "isAdd": false }))
      }

 React.useEffect(()=>{
  if(props?.uomList?.length>0){

      const mappedList = props.uomList.map((item: any) => ({
      ...item,
      reference_id: item.reference_id ?? uuidv4(),
    }));
   setuomList(mappedList);
  

  }
}, [props?.uomList]);

 React.useEffect(()=>{
const handleUOM = props?.handleGetUOMSeteupList;

if (handleUOM && uomList?.length) {
      uomList?.forEach((uom) => {
        handleUOM({
          reference_id: uuidv4(),
          txt_setup_uom: uom?.txt_setup_uom,
          ddl_setup_uom_id: uom?.ddl_setup_uom_id,
          swt_is_saleable_uom: uom?.swt_is_saleable_uom,
          swt_is_purchasable_uom: uom?.swt_is_purchasable_uom,
          swt_is_primary_uom: uom?.swt_is_primary_uom,
          swt_is_conversion_allowed_uom: uom?.swt_is_conversion_allowed_uom,
          swt_uom_status: uom?.swt_uom_status,
        });
      });
    }
  

  }
, [uomList]);


 React.useEffect(()=>{
  if(props?.uom_id>0 &&  uomLists?.data?.length>0){
   // uomsetref()
    if(props?.itemId==0){
   
    setValue("ddl_setup_uom_id",props?.uom_id)
    setValue("swt_is_primary_uom",true)
    setValue("dt_effective_date_from",new Date())
    
    if(props?.product_family=='MEDICINE'){
      setValue("swt_is_conversion_allowed_uom",true)

    }

    handleOnAutoAddclick()
  }
   
  }
  
 },[props?.uom_id,  uomLists?.data])
 const selecteduom=watch("ddl_setup_uom_id")


  const handleOnEdit = () => {
    let Vuom=getValues()
  const vSelectedAddressInd = uomList.findIndex(
      (x) => x.reference_id === Vuom.reference_id
    );
    uomList[vSelectedAddressInd] = {
  reference_id: uuidv4(),
  txt_setup_uom: Vuom?.txt_setup_uom,
  ddl_setup_uom_id: Vuom.ddl_setup_uom_id,
  swt_is_saleable_uom: Vuom.swt_is_saleable_uom,
  swt_is_purchasable_uom: Vuom.swt_is_purchasable_uom,
  swt_is_primary_uom: Vuom.swt_is_primary_uom,
  swt_is_conversion_allowed_uom: Vuom.swt_is_conversion_allowed_uom,
  swt_uom_status: Vuom.swt_uom_status,
  dt_effective_date_from: Vuom?.dt_effective_date_from,
  dt_effective_date_to: Vuom?.dt_effective_date_to,
  ims_item_uom_id:Vuom?.ims_item_uom_id
};
  reset({...defaultValue})
    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
      reference_id:""
    });
   
  };
  const toDateObject = (value?: string | Date | null): Date | null => {
  if (!value) return null;
  return value instanceof Date ? value : new Date(value);
};


    const handleOnCard = (index: number,reference_id:string) => {
    const vuomList = uomList[index];

    console.log("vuomList", vuomList)
    const vdate=vuomList?.dt_effective_date_from ? format(
      new Date(vuomList?.dt_effective_date_from),
      "yyyy-MM-dd HH:mm:ss"
    ):null
    console.log('vuomList1',vdate)
  
    reset({
  reference_id: vuomList?.reference_id,
  txt_setup_uom: vuomList?.txt_setup_uom,
  ddl_setup_uom_id: vuomList.ddl_setup_uom_id,
  swt_is_saleable_uom: vuomList.swt_is_saleable_uom,
  swt_is_purchasable_uom: vuomList.swt_is_purchasable_uom,
  swt_is_primary_uom: vuomList.swt_is_primary_uom,
  swt_is_conversion_allowed_uom: vuomList.swt_is_conversion_allowed_uom,
  swt_uom_status: vuomList.swt_uom_status,
  
               
dt_effective_date_from: toDateObject(vuomList?.dt_effective_date_from),
 
  

                
  dt_effective_date_to: toDateObject(vuomList?.dt_effective_date_to),
   ims_item_uom_id:vuomList?.ims_item_uom_id
 
    });
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
      reference_id:reference_id
    });
  };


 React.useEffect(()=>{
  if(selecteduom>0){
    const Vuomvalue= uomLists?.data.find(
      (x: any) => x.uom_id === selecteduom);
      setValue("txt_setup_uom",Vuomvalue?.uom_code)
    if(selecteduom==props?.uom_id){
      setValue("swt_is_primary_uom",true)
    }else{
      setValue("swt_is_primary_uom",false)
    }

  }
 },[selecteduom])
 console.log("puom",props?.uom_id)

        const vdt_date_from=watch("dt_effective_date_from")
 console.log("uomList",uomList)

  

        const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
          const defaultReturn = undefined;
          if(segmentProperties.isAdd){
          switch (Flag) {
              case "UOM": {
                  return columns?.ddl_uom?.column_visibility &&
                      columns?.ddl_uom?.column_validation_schema_name ?
                      {
                          ...allVs[columns?.ddl_uom?.column_validation_schema_name as 'vsCheckLength']
                              (columns?.ddl_uom?.column_display_name_1,
                                  columns?.ddl_uom?.column_not_null)
                      }
                      : defaultReturn;
              }
              case "EFFECTIVE_FROM": {
                  return columns?.dt_uom_effective_from?.column_visibility &&
                      columns?.dt_uom_effective_from?.column_validation_schema_name ?
                      {
                          ...allVs[columns?.dt_uom_effective_from?.column_validation_schema_name as 'vsCheckLength']
                              (columns?.dt_uom_effective_from?.column_display_name_1,
                                  columns?.dt_uom_effective_from?.column_not_null)
                      }
                      : defaultReturn;
              }
              case "EFFECTIVE_TO": {
                  return columns?.dt_uom_effective_to?.column_visibility &&
                      columns?.dt_uom_effective_to?.column_validation_schema_name ?
                      {
                          ...allVs[columns?.dt_uom_effective_to?.column_validation_schema_name as 'vsCheckLength']
                              (columns?.dt_uom_effective_to?.column_display_name_1,
                                  columns?.dt_uom_effective_to?.column_not_null)
                      }
                      : defaultReturn;
              }
           
  
  
  
  
  
          }
        }
      }, [columns,segmentProperties?.isAdd])

 
     return(
        <FormProvider {...formMethods}>
       <Grid container sx={containerSpacing2CSS}>
  {columns?.ddl_uom?.column_visibility && (
    <Grid xs={12} sm={12} md={3} sx={{ order: columns?.ddl_uom?.column_sequence_no }}>
      <SelectRF
        placeholder='-Select-'
        label={columns?.ddl_uom?.column_display_name_1}
        name="ddl_setup_uom_id"
        rules={fieldValidations('UOM')}
      >
        <Option key={0} value={0?.toString()}>{'-Select-'}</Option>
        {!isUomLoading && (uomLists.data)? uomLists?.data.map((data: any) =>
          <Option key={data.uom_id} value={data.uom_id}>{data.uom_display_name}</Option>
        ) : null}
      </SelectRF>
    </Grid>
  )}

{columns?.dt_uom_effective_from?.column_visibility && (
     <Grid sm={12} md={3.5} xs={12} sx={{ order: columns?.dt_uom_effective_from?.column_sequence_no }}>
     <DateTimePickerRF name="dt_effective_date_from" label={columns?.dt_uom_effective_from?.column_display_name_1}
      rules={fieldValidations('EFFECTIVE_FROM')}
      formControlSx={{
       '& .MuiInput-root': {
         width: '100%'
       }
     }}>

     </DateTimePickerRF>
   </Grid>
  )}
  {columns?.dt_uom_effective_to?.column_visibility && (
     <Grid sm={12} md={3.5} xs={12} sx={{ order: columns?.dt_uom_effective_to?.column_sequence_no }}>
     <DateTimePickerRF name="dt_effective_date_to" label={columns?.dt_uom_effective_to?.column_display_name_1}
     rules={fieldValidations('EFFECTIVE_TO')}
     minDate={vdt_date_from}
     formControlSx={{
       '& .MuiInput-root': {
         width: '100%'
       }
     }}>

     </DateTimePickerRF>
   </Grid>
  )}



  {columns?.swt_saleable_uom?.column_visibility && (
    <Grid xs={4} sm={4} md={2} sx={{ order: columns?.swt_saleable_uom?.column_sequence_no, justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Tooltip title={columns?.swt_saleable_uom?.column_tool_tip}>
        <Stack spacing={0.5} sx={{ display: "flex", justifyContent: "center" }}>
          <FormLabelAT>{columns?.swt_saleable_uom?.column_display_name_1}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_saleable_uom" startDecorator="No" endDecorator="Yes" />
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_purchasable_uom?.column_visibility && (
    <Grid xs={4} sm={12} md={3} sx={{ order: columns?.swt_purchasable_uom?.column_sequence_no, justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <Tooltip title={columns?.swt_purchasable_uom?.column_tool_tip}>
        <Stack spacing={0.5} sx={{ display: "flex", justifyContent: "center" }} direction={"column"}>
          <FormLabelAT>{columns?.swt_purchasable_uom?.column_display_name_1}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_purchasable_uom" startDecorator="No" endDecorator="Yes" />
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_is_primary?.column_visibility && (
    <Grid xs={4} sm={12} md={2.4} sx={{ order: columns?.swt_is_primary?.column_sequence_no, justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Tooltip title={columns?.swt_is_primary.column_tool_tip}>
        <Stack spacing={0.5} sx={{ display: "flex", justifyContent: "center" }} direction={"column"}>
          <FormLabelAT>{columns?.swt_is_primary?.column_display_name_1}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_primary_uom" startDecorator="No" endDecorator="Yes" />
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_uom_conversion?.column_visibility && (
    <Grid xs={5} sm={12} md={2.6} sx={{ order: columns?.swt_uom_conversion?.column_sequence_no, justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Tooltip title={columns?.swt_uom_conversion?.column_tool_tip}>
        <Stack spacing={0.5} sx={{ display: "flex", justifyContent: "center" }} direction={"column"}>
          <FormLabelAT>{columns?.swt_uom_conversion?.column_display_name_1}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_conversion_allowed_uom" startDecorator="No" endDecorator="Yes" />
        </Stack>
      </Tooltip>
    </Grid>
  )}




  {columns?.swt_uom_status?.column_visibility && (
 <Grid xs={6} sm={2.5} md={3} sx={{
    order: columns?.swt_uom_status?.column_sequence_no,
                               justifyContent: "center",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            }}  >
                    <Tooltip title={columns?.swt_uom_status?.column_tool_tip}>
                        <Stack spacing={0.5} sx={{display:"flex", justifyContent:"center" ,alignItems: "center"}} direction={"column"} >
                            <FormLabelAT  >{columns?.swt_uom_status?.column_display_name_1}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_uom_status"
                                startDecorator={"Inactve"} endDecorator={"Active"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
  )}
  
  {columns?.btn_add?.column_visibility && (
  btnvisible.btnUpdate ? (
    <Grid
      xs={0.5}
      sm={0.5}
      md={0.5}
      sx={{
        paddingTop: "25px",
        order: columns?.btn_add?.column_sequence_no,
      }}
    >
      <Tooltip title={columns?.btn_add?.column_display_name_2}>
        <IconButton
          onClick={handleOnEdit}
          size="sm"
          aria-label="Update"
          variant="solid"
          color="primary"
        >
          <SystemUpdateAltIcon sx={{ ...iconSize_16px }} />
        </IconButton>
      </Tooltip>
    </Grid>
  ) : (
    <Grid
      xs={0.5}
      sm={0.5}
      md={0.5}
      sx={{
        paddingTop: "25px",
        order: columns?.btn_add?.column_sequence_no,
      }}
    >
      <Tooltip title={columns?.btn_add?.column_tool_tip}>
        <IconButton
          onClick={handleOnAddclick}
         // disabled={props?.updateProperties?.isDisable}
          size="sm"
          aria-label="Add"
          variant="soft"
          color="primary"
        >
          <AddIcon sx={{ ...iconSize_16px }} />
        </IconButton>
      </Tooltip>
    </Grid>
  )
)}

        </Grid>
        {uomList.length>0 &&(
        <Grid xs={12} sm={12} md={12} sx={{paddingTop:"20px"}}>
        <Sheet sx={{ height: "100%", overflow: 'auto' }}>
        <Table
                    className="list_table"
                stickyHeader
                  sx={CSSTableHeader1}
                    variant="outlined"
                    hoverRow
                    size="sm"
                   // aria-label="striped table"
                    stripe={stripe}
                    borderAxis="bothBetween"
                    // sx={{
                    //     '& tr > *:first-child': {
                    //         position: 'sticky',
                    //         left: 0,
                    //         boxShadow: '1px 0 var(--TableCell-borderColor)',
                    //         bgcolor: 'background.surface',
                    //         zIndex: 1
                    //     },
                    //     tableLayout: "auto",
                      
                    //     //overflow: 'auto',
                    //     zIndex: 1.5
                    // }}
          
                 
        >
            <thead>
                <tr>
                           

                            <th scope="col" style={{ width: 80, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.ddl_uom?.column_display_name_1}</th>
                           
                            <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.dt_uom_effective_from?.column_display_name_1}</th>

                            <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.dt_uom_effective_to?.column_display_name_1}</th>
                            <th scope="col" style={{ width: 80, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.swt_saleable_uom?.column_display_name_1}</th>
                            <th scope="col" style={{ width: 100, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.swt_purchasable_uom?.column_display_name_1}</th>

                            <th scope="col" style={{ width: 90, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.swt_is_primary?.column_display_name_1}</th>
                            <th scope="col" style={{ width: 130, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.swt_uom_conversion?.column_display_name_1}</th>
                            <th scope="col" style={{ width: 80, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.swt_uom_status?.column_display_name_1}</th>
                            <th scope="col" style={{ width: 60, position: 'sticky', left: 0, zIndex: 1 }} >{"Action"}</th>

                       
                </tr>
            </thead>
                    <tbody style={{overflow:"auto"}}>
                    {uomList.map((item :IDefaultValue, index) => (

                        
                        <tr
  key={item?.reference_id}
  style={{
    backgroundColor:
      btnvisible?.reference_id === item?.reference_id ? "rgba(6, 182, 212, 0.24)" : "transparent",
  }}
>
 <td data-label={columns?.ddl_uom?.column_display_name_1}  style={{ position: 'sticky', left: 0, }} >{item.txt_setup_uom}</td> 
                        <td data-label={columns?.dt_uom_effective_from?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{isParseDateFormatter(item.dt_effective_date_from as Date, GlobalDateTimeFormat())}</td> 
                        <td  data-label={columns?.dt_uom_effective_to?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{isParseDateFormatter(item.dt_effective_date_to as Date, GlobalDateTimeFormat())}</td> 
                        <td  data-label={columns?.swt_saleable_uom?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{item.swt_is_saleable_uom ? "Yes":"No"}</td> 
                        <td data-label={columns?.swt_purchasable_uom?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{item.swt_is_purchasable_uom ? "Yes":"No"}</td> 
                        <td data-label={columns?.swt_is_primary?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{item.swt_is_primary_uom ? "Yes":"No"}</td> 
                        <td data-label={columns?.swt_uom_conversion?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{item.swt_is_conversion_allowed_uom ? "Yes":"No"} </td> 
                        <td data-label={columns?.swt_uom_status?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{item.swt_uom_status ? "Active":"InActive"}</td> 
                        <td data-label={"Action"} style={{ position: 'sticky', left: 5, }} >    <IconButton variant="soft" color="primary"
                onClick={() => handleOnCard(index,item?.reference_id)}
              >
                   <EditIcon fontSize="small" />
                                              </IconButton></td> 

                        
                        </tr>
                        

                    ))}
                  
                   
            </tbody>
                </Table>
                </Sheet>
                </Grid>
                )}
                


    </FormProvider>)
 


    }
    export default React.memo(IMS_items_master_form_uom_setup_segment);
    IMS_items_master_form_uom_setup_segment.displayName='IMS_items_master_form_uom_setup_segment'
    