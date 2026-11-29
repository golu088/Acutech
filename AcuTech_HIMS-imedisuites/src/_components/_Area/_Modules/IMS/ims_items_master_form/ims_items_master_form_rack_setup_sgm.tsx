import * as React from "react"
import { containerSpacing2CSS } from "@acutech_appearance/customStyle"
import { Grid, Sheet, Table } from "@mui/joy"
import { FieldErrors, FormProvider, useForm } from "react-hook-form"
import SelectRF from "@acutech_lib/SelectRF";
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { toast } from "react-toastify";
import "@acutech_appearance/responsive_tabel.css";
export interface IDefaultValue {



}
interface IQty {
  qty: number;
  uom: string;
}

interface StorageLocation {
  sl: string;
  rackNumber: string;
  Qty: IQty;
  Shelf: string

  row: number;
  column: number;
}
interface Iprops {
  tab_rack_setup: IRegistrationFormTabDetails | undefined
}
const Ims_items_master_form_rack_setup_sgm = (
  {
    ref,
    ...props
  }: Iprops & {
    ref: React.RefObject<unknown>;
  }
) => {
  const columns = props?.tab_rack_setup?.columns

  const defaultValue: IDefaultValue = {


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
  const rackDataList: StorageLocation[] =
    [
      {
        "sl": "SL-001",
        "rackNumber": "R-01",
        "Shelf": "Shelf1",
        "Qty": {
          "qty": 4,
          "uom": " Pack "
        },
        "row": 2,
        "column": 3
      },
      {
        "sl": "SL-002",
        "rackNumber": "R-02",
        "Shelf": "Shelf2",
        "Qty": {
          "qty": 17,
          "uom": " Pack "
        },
        "row": 4,
        "column": 5
      },
      {
        "sl": "SL-003",
        "rackNumber": "R-03",
        "Shelf": "Shelf3",
        "Qty": {
          "qty": 10,
          "uom": " Strip10"
        },
        "row": 6,
        "column": 7
      },
      {
        "sl": "SL-004",
        "rackNumber": "R-04",
        "Shelf": "Shelf4",

        "Qty": {
          "qty": 140,
          "uom": "Unit "
        },
        "row": 8,
        "column": 9
      },
      {
        "sl": "SL-005",
        "rackNumber": "R-05",
        "Shelf": "Shelf5",
        "Qty": {
          "qty": 120,
          "uom": "Unit"
        },
        "row": 10,
        "column": 11
      },
      {
        "sl": "SL-006",
        "rackNumber": "R-06",
        "Shelf": "Shelf6",
        "Qty": {
          "qty": 10,
          "uom": "Pack "
        },
        "row": 12,
        "column": 13
      },
      {
        "sl": "SL-007",
        "rackNumber": "R-07",
        "Shelf": "Shelf7",
        "Qty": {
          "qty": 11,
          "uom": "  Strip10"
        },
        "row": 14,
        "column": 15
      },
      {
        "sl": "SL-008",
        "rackNumber": "R-08",
        "Shelf": "Shelf8",

        "Qty": {
          "qty": 38,
          "uom": "Unit "
        },
        "row": 16,
        "column": 17
      }
    ]
  const [stripe, setStripe] = React.useState("odd");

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
          // setshouldFocusErrors(value)
          if (value) {
            isValidated = false;
            const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
            const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;

            toast.error(param[eProperty]?.message);
          }




        }
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    }

  }));
  return (
    <FormProvider  {...formMethods}>

      <Grid container sx={containerSpacing2CSS}>

        {columns?.ddl_bin_name?.column_visibility && (
          <Grid xs={12} sm={3} md={3} sx={{
            order: columns?.ddl_bin_name?.column_sequence_no
          }}>
            <SelectRF placeholder='-Select-' label={columns?.ddl_bin_name?.column_display_name_1} name="ddl_bin_id"
            // rules={{ ...vsCheckSelect("Product Familye") }}
            >
              {/* {
        !isaddressLoading && (addressList.data) ? addressList?.data.map((data: any) =>
          <Option key={data.address_type_id} value={data.address_type_id?.toString()}>{data.address_type_code}</Option>
        ) : null
      } */}
            </SelectRF>
          </Grid>
        )}

        {columns?.ddl_rack_no?.column_visibility && (
          <Grid xs={12} sm={2} md={2} sx={{
            order: columns?.ddl_rack_no?.column_sequence_no
          }}>
            <SelectRF placeholder='-Select-' label={columns?.ddl_rack_no?.column_display_name_1} name="ddl_rack_number"
            // rules={{ ...vsCheckSelect("Product Familye") }}
            >
              {/* {
        !isaddressLoading && (addressList.data) ? addressList?.data.map((data: any) =>
          <Option key={data.address_type_id} value={data.address_type_id?.toString()}>{data.address_type_code}</Option>
        ) : null
      } */}
            </SelectRF>
          </Grid>
        )}

        {columns?.ddl_default_rack?.column_visibility && (
          <Grid xs={12} sm={3} md={3} sx={{
            order: columns?.ddl_default_rack?.column_sequence_no
          }}>
            <SelectRF placeholder='-Select-' label={columns?.ddl_default_rack?.column_display_name_1} name="ddl_default_rack"
            // rules={{ ...vsCheckSelect("Product Familye") }}
            >
              {/* {
        !isaddressLoading && (addressList.data) ? addressList?.data.map((data: any) =>
          <Option key={data.address_type_id} value={data.address_type_id?.toString()}>{data.address_type_code}</Option>
        ) : null
      } */}
            </SelectRF>
          </Grid>
        )}

        {columns?.ddl_default_column?.column_visibility && (
          <Grid xs={12} sm={2} md={2} sx={{
            order: columns?.ddl_default_column?.column_sequence_no
          }}>
            <SelectRF placeholder='-Select-' label={columns?.ddl_default_column?.column_display_name_1} name="ddl_default_column"
            // rules={{ ...vsCheckSelect("Product Familye") }}
            >
              {/* {
        !isaddressLoading && (addressList.data) ? addressList?.data.map((data: any) =>
          <Option key={data.address_type_id} value={data.address_type_id?.toString()}>{data.address_type_code}</Option>
        ) : null
      } */}
            </SelectRF>
          </Grid>
        )}

        {columns?.ddl_default_row?.column_visibility && (
          <Grid xs={12} sm={2} md={2} sx={{
            order: columns?.ddl_default_row?.column_sequence_no
          }}>
            <SelectRF placeholder='-Select-' label={columns?.ddl_default_row?.column_display_name_1} name="ddl_default_Row"
            // rules={{ ...vsCheckSelect("Product Familye") }}
            >
              {/* {
        !isaddressLoading && (addressList.data) ? addressList?.data.map((data: any) =>
          <Option key={data.address_type_id} value={data.address_type_id?.toString()}>{data.address_type_code}</Option>
        ) : null
      } */}
            </SelectRF>
          </Grid>
        )}

        <Grid xs={12} sm={12} md={12} sx={{ paddingTop: "20px", order: columns?.lbl_sl_no.column_sequence_no }}>
          <Sheet sx={{ height: "100%", overflow: 'auto' }}>
            <Table
              className="list_table"
              stickyHeader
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


                  {columns?.lbl_sl_no?.column_visibility && (
                    <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.lbl_sl_no?.column_display_name_1}</th>
                  )}

                  {columns?.lbl_rack_no?.column_visibility && (
                    <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.lbl_rack_no?.column_display_name_1}</th>
                  )}

                  {columns?.lbl_shelf?.column_visibility && (
                    <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.lbl_shelf?.column_display_name_1}</th>
                  )}

                  {columns?.lbl_qty?.column_visibility && (
                    <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.lbl_qty?.column_display_name_1}</th>
                  )}

                  {columns?.lbl_row_column?.column_visibility && (
                    <th scope="col" style={{ width: 110, position: 'sticky', left: 0, zIndex: 1 }} >{columns?.lbl_row_column?.column_display_name_1}</th>
                  )}

                </tr>
              </thead>
              <tbody style={{ overflow: "auto" }}>
                {rackDataList.map((item: StorageLocation, index) => (

                  <tr key={index}> <td data-label={columns?.lbl_sl_no?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{index + 1}</td>
                    <td data-label={columns?.lbl_rack_no?.column_display_name_1}  style={{ position: 'sticky', left: 0, }} >{item.rackNumber}</td>
                    <td data-label={columns?.lbl_shelf?.column_display_name_1}  style={{ position: 'sticky', left: 0, }} >{item.Shelf}</td>
                    <td data-label={columns?.lbl_qty?.column_display_name_1} style={{ position: 'sticky', left: 0, }} >{item.Qty.qty}{item.Qty.uom}</td>
                    <td data-label={columns?.lbl_row_column?.column_display_name_1}  style={{ position: 'sticky', left: 0, }} >{item.row},{item.column}</td>


                  </tr>


                ))}





              </tbody>
            </Table>
          </Sheet>
        </Grid>
      </Grid>
    </FormProvider>

  )
}
export default React.memo(Ims_items_master_form_rack_setup_sgm)
Ims_items_master_form_rack_setup_sgm.displayName = 'Ims_items_master_form_rack_setup_sgm'
