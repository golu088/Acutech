import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import FileUploader from "@acutech_lib/FileUploader";

import { Grid, Tab, tabClasses, TabList, TabPanel, Tabs } from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";

export interface IDefaultValue {
  txt_long_description: string;
  txt_warrenty_support: string;
}
interface Iprops {
  ecommercedata: IDefaultValue;
}
const Ims_items_master_form_e_commerce_sgm = (
  {
    ref,
    ...props
  }: Iprops & {
    ref: React.RefObject<unknown>;
  }
) => {
  const SupportRef = React.useRef<any>(null);
  const DescriptionRef = React.useRef<any>(null);
  const [fileURLs, setFileURLs] = React.useState<object>();
  const [segmentProperties, setSegmentProperties] = React.useState<{
    isCkEditorLoaded: boolean;
  }>({
    isCkEditorLoaded: false,
  });
  const defaultValue: IDefaultValue = {
    txt_long_description: "",
    txt_warrenty_support: "",
  };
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

  React.useImperativeHandle(ref, () => ({
    getData: async (value: boolean) => {
      // const vvdata=value
      let isValidated = true;

      let params: IDefaultValue = defaultValue;

      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          //setshouldFocusErrors(value)
          //if(value){
          isValidated = false;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;

          toast.error(param[eProperty]?.message);
          // }
        }
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    },
  }));

  console.log("fileURLs", fileURLs);
  const vdata=watch("txt_warrenty_support")
  console.log("txt_warrenty_support",vdata)

  const handleFilesChange = (urls: object) => {
    setFileURLs(urls);
  };

  React.useEffect(() => {
    reset({ ...props?.ecommercedata });
  }, [props?.ecommercedata]);

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12} sm={12} md={12}>
          <Tabs
            variant="outlined"
            aria-label="Pricing plan"
            //orientation={istab ? "horizontal" : "vertical"}
            // defaultValue={0}
            sx={{
              // width: 343,
              borderRadius: "lg",
              boxShadow: "sm",
              overflow: "auto",
            }}
            //value={tabindex}
            onChange={(
              e: React.SyntheticEvent | null,
              val: number | string | null
            ) => {
              if (typeof val === "number") {
                //onChangeTab(val, e);
              }
            }}
          >
            <TabList
              disableUnderline
              tabFlex={1}
              sx={{
                [`& .${tabClasses.root}`]: {
                  fontSize: "sm",
                  fontWeight: "lg",
                  [`&[aria-selected="true"]`]: {
                    color: "primary.500",
                    bgcolor: "background.surface",
                  },
                  [`&.${tabClasses.focusVisible}`]: {
                    outlineOffset: "-4px",
                  },
                },
              }}
              // onChange={(e: React.SyntheticEvent | null, val: number | string | null) => {
              //     if (typeof val === 'number') {
              //         handleOnchange(val);
              //     }
              // }}
            >
              <Tab
                variant="soft"
                name="personal_info_tab"
                ///sx={{ display: x.txt_relation_code === "Self" ? "none" :"unset"  }}
                disableIndicator
              >
                Item Image
              </Tab>

              <Tab
                variant="soft"
                name={"dependent_details_tab"}
                disableIndicator
              >
                Long Description
              </Tab>

              <Tab disableIndicator variant="soft" name="contact_info_tab">
                Warranty & Support
              </Tab>
            </TabList>
            <TabPanel
              value={0}
              // sx={{ display: x.txt_relation_code === "self" ? "none" : "unset"}}
            >
              <Grid md={3} sm={6} xs={12}>
                <FileUploader
                  height={"30px"}
                  margin_top={"0px"}
                  //  name={"ptn_upd_icon_path"
                  onFilesChange={() => {}}
                ></FileUploader>
              </Grid>
              <Grid md={3} sm={6} xs={12}>
                <FileUploader
                  height={"30px"}
                  margin_top={"0px"}
                  //  name={"ptn_upd_icon_path"
                  onFilesChange={() => {}}
                ></FileUploader>
              </Grid>
              <Grid md={3} sm={6} xs={12}>
                <FileUploader
                  height={"30px"}
                  margin_top={"0px"}
                  //  name={"ptn_upd_icon_path"
                  onFilesChange={handleFilesChange}
                ></FileUploader>
              </Grid>
            </TabPanel>
            <TabPanel value={1} keepMounted>
              <Grid sm={12} md={12} xs={12}>
                {/* <CKEditorClientRF
                  label={""}
                  title={""}
                  name="txt_long_description"
                ></CKEditorClientRF> */}
                  <CKEditorClientRF label={null}  disabled={false} name="txt_long_description" />
              </Grid>
            </TabPanel>
            <TabPanel value={2} keepMounted>
              <Grid sm={12} md={12} xs={12}>
                {/* <CKEditorClientRF
                  label={""}
                  title={""}
                  name="txt_warrenty_support"
                ></CKEditorClientRF> */}  
                <CKEditorClientRF  label={null}  disabled={false}name="txt_warrenty_support" />

                
              </Grid>
            </TabPanel>
          </Tabs>
        </Grid>
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Ims_items_master_form_e_commerce_sgm);
Ims_items_master_form_e_commerce_sgm.displayName =
  "Ims_items_master_form_e_commerce_sgm";
