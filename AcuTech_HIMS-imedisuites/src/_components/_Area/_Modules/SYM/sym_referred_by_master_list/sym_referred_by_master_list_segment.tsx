'use client';
import * as React from "react";
import { Table } from '@mui/joy';
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";


export interface IReferredByMaster {

}
const initValues: IReferredByMaster = {

}
interface IProps {

}
const SYM_referred_by_master_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const [stripe, setStripe] = React.useState("odd");
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Patient Referred By List"}
                subtitle='Please Enter Patient Referred By Details'
            >
                <Table
                    className="list_table"
                    size="sm"
                    aria-label="striped table"
                    stripe={stripe}
                    borderAxis="xBetween"
                    sx={CSSTableHeader1}
                >
                    <thead>
                        <tr>
                            <th style={{ width: 40 }} scope="col">SL No.</th>
                            <th scope="col" style={{ width: 100 }}>
                                Referred By Type
                            </th>
                            <th scope="col" style={{ width: 120 }}>
                                Referred By Name
                            </th>
                            <th scope="col" style={{ width: 100 }}>
                                Referred By Code
                            </th>
                            <th scope="col" style={{ width: 120 }}>
                                Display Name
                            </th>
                            <th scope="col" style={{ width: 70 }}>
                                City
                            </th>
                            <th scope="col" style={{ width: 60 }}>
                                status
                            </th>
                            <th scope="col" style={{ width: 50 }}>
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>

                    </tbody>
                </Table>
            </LayoutSet1>
        </FormProvider>

    );
};

export default React.memo(SYM_referred_by_master_segment);
SYM_referred_by_master_segment.displayName = "SYM_referred_by_master_segment"
