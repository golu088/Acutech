import * as React from "react";
import {
    Button,
    DialogTitle,
    Divider,
    ModalClose,
    Stack,
} from "@mui/joy";
import { FormProvider, useForm } from "react-hook-form";
import { defaultAdvancedFilterValues, IAdvancedFilterValues } from "../Ibms_billing";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";


interface IProps {
    onClose: () => void;
    defaultValues: IAdvancedFilterValues;
    onApply: (values: IAdvancedFilterValues) => void;
}

const Bms_billing_advanced_filter_sgm = ({
    onClose,
    defaultValues,
    onApply,
}: IProps) => {
    const formMethods = useForm<IAdvancedFilterValues>({
        defaultValues,
    });

    const { handleSubmit, watch, setValue } = formMethods;

    const onSubmit = (data: IAdvancedFilterValues) => {
        onApply(data);
        onClose();
    };

    const onClear = () => {
        onApply(defaultAdvancedFilterValues);
        onClose();
    };

    return (
        <LayoutSet1 title="Advanced Filter"
            toolbar={
                <Stack
                    direction={"row"}
                    spacing={1}
                    alignItems={"center"}
                    justifyContent={"flex-end"}
                    marginRight={"40px"}
                    width={"100%"}
                >    <ModalClose
                        onClick={() => onClose()}
                        sx={{
                            position: "static",
                            transform: "none",
                            ml: 1,
                        }}
                    />
                </Stack>
            }

            footer={<Stack
                direction="row"
                spacing={5}
                justifyContent="center"
                mt={"8px"}
                mb={"8px"}
            >
                <Button variant="outlined" color="neutral" size="sm" onClick={onClear}>
                    Clear
                </Button>
                <Button variant="solid" color="primary" size="sm" onClick={handleSubmit(onSubmit)}>
                    Apply
                </Button>
            </Stack>}
            showFooterDivider={true}
        >
            <FormProvider {...formMethods}>
                <Stack spacing={1} mb={2}>
                    <CheckboxRF
                        name="chk_auto_billed"
                        label="Show Only Auto Billed Item"
                    />
                    <CheckboxRF
                        name="chk_auto_billed_started"
                        label="Show Only Auto Billed Started Item"
                    />
                </Stack>
            </FormProvider>
        </LayoutSet1>

    );
};

export default React.memo(Bms_billing_advanced_filter_sgm);