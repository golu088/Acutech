"use client";
import * as React from "react";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import { Button, Divider, Grid, Sheet, Table } from "@mui/joy";
import { IDepartmentWiseColumnDetails } from "./Ibms_finalize_bill_sec";
import "@acutech_appearance/responsive_tabel.css";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentWiseDiscountExceptInvoiceAmountEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import _ from "lodash";
import Bms_billing_dept_wise_row from "./bms_billing_dept_wise_row";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import Bms_department_wise_Apporved_seg from "./bms_department_wise_Apporved_seg";
interface IProps {
  tab_department_wise_discount?: IDepartmentWiseColumnDetails;
  BillingHeaderId?: number;
}
interface IDepWiseDiscDetails {
  txt_discountable_percent: number | null;
  txt_discount: number | null;
  list_data: any[]

}
const Bms_department_wise_discount_popup_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }

) => {
  const columns = props.tab_department_wise_discount;
  const discountTypesRef = React.useRef<any[]>([]);
  const initValues: IDepWiseDiscDetails = {
    txt_discountable_percent: null,
    txt_discount: null,
    list_data: []
  };
  const formMethods = useForm<IDepWiseDiscDetails>({
    defaultValues: initValues,
  });
  const [initialAPIData, setInitialAPIData] = React.useState<any[]>([]);
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
    control,
    register,
  } = formMethods;

  const { fields: list_data, update: updateProgress } = useFieldArray({
    control,
    name: "list_data",
  });

  // console.log("list_data", list_data);
  const {
    data: DeptDiscBilllist,
    isLoading: isListLoading,
    isFetching: isListFetching,
    isError: isListError,
    isRefetching: isListRefetching,
    refetch: DeptDiscBillRefetch,
  } = useQuery({
    queryKey: ["ListKey", props?.BillingHeaderId],
    queryFn: async () => {
      return await GetDepartmentWiseDiscountExceptInvoiceAmountEP("", props?.BillingHeaderId, "", "", "", true, 5, 1);
    },
  });
  const { data: discountTypes, isLoading } = useQuery<any[]>({
    queryKey: ["Type"],
    queryFn: async () => {
      const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
      return res?.data;
    },
  });

  const default_discount_type = React.useMemo(() => {
    if (discountTypes && discountTypes.length > 0) {
      return discountTypes.map((item: any) => ({
        "billing_discount_header_id": null,
        "discount_type_id": item.id,
        "discount_rate_percent": null,
        "discount_amount": null,
        "discount_type_code": item.code,
        "discount_type_name": item.value

      }));
    }
    return [];
  }, [discountTypes]);


  // React.useEffect(() => {
  //   if (DeptDiscBilllist?.data && DeptDiscBilllist?.data.length > 0) {
  //     const updatedData = DeptDiscBilllist.data.map((dept: any) => {
  //       // Handle department_discounts
  //       if (Array.isArray(dept.department_discounts)) {
  //         const existingCodes = dept.department_discounts.map((d: any) => d.discount_type_code);
  //         const missingDiscounts = default_discount_type.filter((defaultDisc: any) =>
  //           !existingCodes.includes(defaultDisc.discount_type_code)
  //         );
  //         dept.department_discounts = [...dept.department_discounts, ...missingDiscounts];
  //       } else {
  //         dept.department_discounts = [...default_discount_type];
  //       }

  //       // Handle item_list_json
  //       if (Array.isArray(dept.item_list_json)) {
  //         dept.item_list_json = dept.item_list_json.map((item: any) => {
  //           if (Array.isArray(item.discounts)) {
  //             const existingCodes = item.discounts.map((d: any) => d.discount_type_code);
  //             const missingDiscounts = default_discount_type.filter((defaultDisc: any) =>
  //               !existingCodes.includes(defaultDisc.discount_type_code)
  //             ).map((d: any) => ({
  //               ...d,
  //               billing_discount_id: null
  //             }));
  //             item.discounts = [...item.discounts, ...missingDiscounts];
  //           } else {
  //             item.discounts = default_discount_type.map((discount: any) => ({
  //               ...discount,
  //               billing_discount_id: null
  //             }));
  //           }
  //           return item;
  //         });
  //       }

  //       return dept;
  //     });

  //     setValue("list_data", updatedData);
  //   }
  //   else {
  //     reset();
  //   }
  // }, [DeptDiscBilllist?.data, default_discount_type, setValue, reset]);


  const [stripe, setStripe] = React.useState<string>("odd");

  React.useEffect(() => {
    if (DeptDiscBilllist?.data && DeptDiscBilllist?.data.length > 0) {
      const updatedData = DeptDiscBilllist.data.map((dept: any) => {
        // Ensure department_discounts always has all discount types
        if (Array.isArray(dept.department_discounts)) {
          const existingCodes = dept.department_discounts.map((d: any) => d.discount_type_code);
          const missingDiscounts = default_discount_type.filter(
            (defaultDisc: any) => !existingCodes.includes(defaultDisc.discount_type_code)
          );
          dept.department_discounts = [...dept.department_discounts, ...missingDiscounts];
        } else {
          dept.department_discounts = [...default_discount_type];
        }

        // Ensure item_list_json always has all discounts (optional)
        if (Array.isArray(dept.item_list_json)) {
          dept.item_list_json = dept.item_list_json.map((item: any) => {
            if (Array.isArray(item.discounts)) {
              const existingCodes = item.discounts.map((d: any) => d.discount_type_code);
              const missingDiscounts = default_discount_type
                .filter((defaultDisc: any) => !existingCodes.includes(defaultDisc.discount_type_code))
                .map((d: any) => ({
                  ...d,
                  billing_discount_id: null,
                }));
              item.discounts = [...item.discounts, ...missingDiscounts];
            } else {
              item.discounts = default_discount_type.map((discount: any) => ({
                ...discount,
                billing_discount_id: null,
              }));
            }
            return item;
          });
        }

        return dept;
      });

      // Set to form
      setValue("list_data", updatedData);

      // Deep clone and save as original API data
      setInitialAPIData(JSON.parse(JSON.stringify(updatedData)));
    } else {
      reset();
      setInitialAPIData([]);
    }
  }, [DeptDiscBilllist?.data, default_discount_type, setValue, reset]);



  const allDiscountCodes = React.useMemo(() => {
    const codes = new Set<string>();

    list_data?.forEach((row: any) => {
      const discounts = row.department_discount ?? default_discount_type;
      discounts.forEach((d: any) => {
        if (d.discount_type_code) {
          codes.add(d.discount_type_code);
        }
      });
    });

    return Array.from(codes);
  }, [list_data, default_discount_type]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: {
        list_data: any[];
      } = {
        list_data: [],
      };
      await handleSubmit((param: any) => {
        const vDiease = param.list_data;
        params = { list_data: vDiease };
      })();

      return params;
    },
    // getApprovedDiscountData: async () => {
    //   const discountTypesData = discountTypesRef?.current?.DepDiscountType();
    // }
  }));
  // const Onclick = (async () => {
  //   const discountTypesData = await discountTypesRef?.current?.DepDiscountType();
  //   console.log("discountTypesData", discountTypesData);
  // })
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={{ ...containerSpacing2CSS }}
      // sx={{ justifyContent: "center", height: "calc(100vh - 200px)" }}
      >
        {/* <Button onClick={Onclick}>Test</Button> */}
        <Grid xs={12}>
          <Sheet
            variant="outlined"
            sx={{
              borderRadius: "8px",
              width: "100%",
              overflowX: "auto",
            }}
          >
            <Table
              stickyHeader
              stripe={stripe}
              size="sm"
              borderAxis="both"
              className="list_table"
              sx={{
                borderCollapse: "collapse",
                borderRadius: "100px",
                minWidth: 900,
                tableLayout: "auto",
                "& th": {
                  backgroundColor: "var(--Main-Header-Background)",
                  color: "white",
                  minHeight: 0,
                  height: "0.4rem",
                  fontSize: "11px",
                  padding: "3px",
                },
                "& td": {
                  height: "unset !important",
                },
              }}
            >
              <thead>

                <tr>
                  <th style={{ width: 50 }}>Sl.</th>
                  <th style={{ width: 120 }}>Department</th>
                  {/* <th style={{ width: 40 }} colSpan={3}></th> */}
                  <th style={{ width: 70, textAlign: "left" }}>Bill. Amt.</th>
                  <th style={{ width: 70, textAlign: "left" }}>Disc. Amt.</th>

                  {allDiscountCodes.includes("ITEM_DISC") && (
                    <th style={{ width: 195 }}>SP Disc.</th>
                  )}
                  {allDiscountCodes.includes("MOU_DISC") && (
                    <th style={{ width: 195 }}>MOU Disc.</th>
                  )}
                  {allDiscountCodes.includes("ORG_DISC") && (
                    <th style={{ width: 190 }}>ORG Disc.</th>
                  )}
                  {allDiscountCodes.includes("DIS_DISC") && (
                    <th style={{ width: 190 }}>Disallow Disc.</th>
                  )}
                  {allDiscountCodes.includes("HED_DISC") && (
                    <th style={{ width: 190 }}>Head Disc.</th>
                  )}
                  <th style={{ width: 15, textAlign: "left" }}>Quantity</th>
                  <th style={{ width: 75, textAlign: "right" }}>Payable</th>
                </tr>
              </thead>
              <tbody>

                {list_data?.map((dept, index) => {

                  return (
                    <Bms_billing_dept_wise_row
                      setValue={setValue}
                      getValues={getValues}
                      key={dept.id}
                      itemList={dept.item_list_json}
                      department_name={dept.department_code}
                      amount={dept.amount}
                      discountable_amount={dept.discountable_amount}
                      index={index}
                      allDiscountCodeschild={allDiscountCodes}
                      allDiscountCodes={dept.department_discounts}
                      apInvoice={dept.tooltip ?? ''}
                    />
                  )
                })}
              </tbody>
            </Table>
          </Sheet>
        </Grid>
        {/* <Grid xs={12}>
          <Divider>Aprroved</Divider>
        </Grid>
        <Grid xs={12}>
          <Bms_department_wise_Apporved_seg initialAPIData={initialAPIData} ref={discountTypesRef} />
        </Grid> */}
      </Grid>

    </FormProvider>
  );
};
export default React.memo(Bms_department_wise_discount_popup_seg);
Bms_department_wise_discount_popup_seg.displayName =
  "Bms_department_wise_discount_popup_seg";
