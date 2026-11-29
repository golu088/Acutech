import * as React from "react";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemDecorator,
  Option,
  Stack,
} from "@mui/joy";
import ReactCardFlip from "react-card-flip";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import EditIcon from "@mui/icons-material/Edit";
import { CSSEditIconBtn1 } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { v4 as uuidv4 } from "uuid";
import { IFieldList, IMammographyFormTabDetails } from "./IMammography_type";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";

const defaultValue: IFieldList = {
  reference_id: "",
  // header_reference_id: "",
  txt_seq_no: "",
  ddl_fields_type: "",
  txt_field_name: "",
};
interface IField {
  btnUpdate: boolean;
  index: number;
}
const Type = [
  { id: 0, value: "Input" },
  { id: 1, value: "Select" },
  { id: 2, value: "Typography" },
  { id: 3, value: "Input Numeric" },
];

interface IProps {
  onHandleSaveListData?: ({
    index,
    formData,
  }: {
    index: number;
    formData: IFieldList;
  }) => void;
  index: number;
  default_list?: IFieldList[];
  tab_entry_panel?: IMammographyFormTabDetails;
}
type AdditionalFieldType = "FIELD_NAME" | "FIELD_TYPE" | "SEQ_NO";
const Dms_mammogram_entry_panel_sgm = ({
  ref,
  onHandleSaveListData,
  index,
  default_list,
  tab_entry_panel,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  let columns = tab_entry_panel?.columns;
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [btnvisible, setbtnvisible] = React.useState<IField>({
    btnUpdate: false,
    index: 0,
  });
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

  const handleOnSubmit = async () => {
    await handleSubmit(
      (param: IFieldList) => {
        let pdata = getValues();

        const data = {
          reference_id: uuidv4(),
          // header_reference_id: pdata?.header_reference_id,
          txt_seq_no: pdata?.txt_seq_no,
          ddl_fields_type: pdata?.ddl_fields_type ?? "",
          txt_field_name: pdata?.txt_field_name ?? "",
        };
        onHandleSaveListData &&
          onHandleSaveListData({
            index: index,
            formData: data,
          });
        setIsFlipped(!isFlipped);
        reset({ ...defaultValue });
      },
      (param: FieldErrors<IFieldList>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IFieldList;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IFieldList
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };
  const handleOnEdit = React.useCallback(
    (e: React.MouseEvent, index: number) => {
      e.preventDefault();
      setIsFlipped(!isFlipped);
      const listdata: IFieldList | undefined =
        default_list && default_list[index] && default_list[index];
      reset({
        reference_id: listdata?.reference_id,
        // header_reference_id: listdata?.header_reference_id,
        txt_seq_no: listdata?.txt_seq_no,
        ddl_fields_type: listdata?.ddl_fields_type ?? "",
        txt_field_name: listdata?.txt_field_name ?? "",
      });
      setbtnvisible({
        ...btnvisible,
        btnUpdate: true,
        index: index,
      });
    },
    [isFlipped]
  );
  const handleOnUpdate = async () => {
    await handleSubmit(
      (param: IFieldList) => {
        let pdata = getValues();
        const data = {
          reference_id: pdata.reference_id,
          // header_reference_id: pdata.header_reference_id,
          txt_seq_no: pdata?.txt_seq_no,
          ddl_fields_type: pdata?.ddl_fields_type ?? "",
          txt_field_name: pdata?.txt_field_name ?? "",
        };
        onHandleSaveListData &&
          onHandleSaveListData({
            index: index,
            formData: data,
          });
        setbtnvisible({
          ...btnvisible,

          btnUpdate: false,
          index: 0,
        });
        reset({ ...defaultValue });
        setIsFlipped(!isFlipped);
      },
      (param: FieldErrors<IFieldList>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IFieldList;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IFieldList
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "FIELD_NAME": {
          return columns?.txt_field_name?.column_visibility &&
            columns?.txt_field_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_field_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_field_name?.column_display_name_1,
                  columns?.txt_field_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "FIELD_TYPE": {
          return columns?.ddl_fields_type?.column_visibility &&
            columns?.ddl_fields_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_fields_type
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_fields_type?.column_display_name_1,
                  columns?.ddl_fields_type?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SEQ_NO": {
          return columns?.txt_seq_no?.column_visibility &&
            columns?.txt_seq_no?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_seq_no
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_seq_no?.column_display_name_1,
                  columns?.txt_seq_no?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  return (
    <FormProvider {...formMethods}>
      <Card
        sx={{
          minHeight: 80,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          p: 0.5,
        }}
        variant="outlined"
      >
        <CardContent sx={{ flexGrow: 1, minHeight: 80, height: "100%" }}>
          <ReactCardFlip isFlipped={isFlipped} flipDirection="horizontal">
            <Box className="CardFront">
              {default_list?.map((item: IFieldList, index) => {
                return (
                  <List key={item?.reference_id}>
                    <ListItem
                      endAction={
                        <IconButton
                          color="neutral"
                          variant="solid"
                          data-action="edit"
                          sx={CSSEditIconBtn1}
                          onClick={(e) => {
                            handleOnEdit(e, index);
                          }}
                          size="sm"
                        >
                          <EditIcon sx={{ ...iconSize_15px }}></EditIcon>
                        </IconButton>
                      }
                    >
                      <ListItemButton>
                        <ListItemDecorator>
                          {item?.txt_seq_no}
                        </ListItemDecorator>
                        {item.txt_field_name}
                      </ListItemButton>
                    </ListItem>
                    <ListDivider inset="startContent" />
                  </List>
                );
              })}
              {default_list && default_list?.length > 0 ? (
                <Box
                  sx={{
                    minHeight: 80,
                    height: "100%",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-end",
                    justifyContent: "flex-end",
                  }}
                >
                  <>
                    {columns?.btn_add_more?.column_visibility && (
                      <Stack
                        direction="row-reverse"
                        sx={{
                          justifyContent: "flex-start",
                          alignItems: "flex-end",
                        }}
                      >
                        <Button
                          onClick={() => {
                            setIsFlipped(!isFlipped);
                          }}
                        >
                          {columns?.btn_add_more?.column_display_name_1}
                        </Button>
                      </Stack>
                    )}
                  </>
                </Box>
              ) : (
                <Box
                  sx={{
                    minHeight: 80,
                    height: "100%",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <>
                    {columns?.btn_add_more?.column_visibility && (
                      <Stack
                        direction="row"
                        sx={{
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Button
                          onClick={() => {
                            setIsFlipped(!isFlipped);
                          }}
                        >
                          {columns?.btn_add_more?.column_display_name_1}
                        </Button>
                      </Stack>
                    )}
                  </>
                </Box>
              )}
            </Box>

            <Box>
              <Grid container>
                {columns?.txt_field_name?.column_visibility && (
                  <Grid sm={12} md={12} xs={12}>
                    <InputRF
                      name={"txt_field_name"}
                      label={columns?.txt_field_name?.column_display_name_1}
                      rules={fieldValidations("FIELD_NAME")}
                      isRequired={columns?.txt_field_name?.column_not_null}
                      autoComplete="off"
                    ></InputRF>
                  </Grid>
                )}
                {columns?.ddl_fields_type?.column_visibility && (
                  <Grid sm={12} md={12} xs={12}>
                    <SelectRF
                      name={"ddl_fields_type"}
                      label={columns?.ddl_fields_type?.column_display_name_1}
                      rules={fieldValidations("FIELD_TYPE")}
                      isRequired={columns?.ddl_fields_type?.column_not_null}
                    >
                      {Type.map((x) => (
                        <Option key={x.id} value={x.value}>
                          {x.value}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.txt_seq_no?.column_visibility && (
                  <Grid sm={12} md={12} xs={12}>
                    <InputRF
                      name={"txt_seq_no"}
                      label={columns?.txt_seq_no?.column_display_name_1}
                      autoComplete="off"
                      rules={fieldValidations("SEQ_NO")}
                      isRequired={columns?.txt_seq_no?.column_not_null}
                    ></InputRF>
                  </Grid>
                )}
              </Grid>
              <CardActions
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {columns?.btn_dismiss?.column_visibility && (
                  <Button
                    color="danger"
                    variant="soft"
                    onClick={() => {
                      setIsFlipped(!isFlipped);
                      reset({ ...defaultValue });
                    }}
                  >
                    {columns?.btn_dismiss?.column_display_name_1}
                  </Button>
                )}
                {columns?.btn_save?.column_visibility && (
                  <>
                    {btnvisible.btnUpdate ? (
                      <Button onClick={handleOnUpdate}>
                        {columns?.btn_save?.column_display_name_1}
                      </Button>
                    ) : (
                      <Button onClick={handleOnSubmit}>
                        {columns?.btn_save?.column_display_name_2}
                      </Button>
                    )}
                  </>
                )}
              </CardActions>
            </Box>
          </ReactCardFlip>
        </CardContent>
      </Card>
    </FormProvider>
  );
};
export default React.memo(Dms_mammogram_entry_panel_sgm);
Dms_mammogram_entry_panel_sgm.displayName = "Dms_mammogram_entry_panel_sgm";
