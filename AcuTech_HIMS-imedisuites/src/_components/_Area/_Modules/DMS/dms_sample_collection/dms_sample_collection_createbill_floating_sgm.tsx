import * as React from 'react';
import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/joy';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    shift,
    useDismiss,
    useRole,
    useInteractions,
    FloatingFocusManager,
    arrow,
    FloatingArrow,
} from '@floating-ui/react';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import DateTimePickerRF from '@acutech_lib/DateTimePickerRF';
import { FormProvider, useForm } from 'react-hook-form';

export interface ICreateBillState {
    isPopper: boolean;
    referenceElement: HTMLButtonElement | null;
}

interface IProps {
    createBill: ICreateBillState;
    handleOnNo: () => void;
    handleOnYes: (billingDate: Date | null) => void | Promise<void>;
    isLoading?: boolean;
}

const Dms_sample_collection_createbill_floating_sgm = ({
    createBill,
    handleOnNo,
    handleOnYes,
    isLoading,
}: IProps) => {
    const formMethods = useForm({
        defaultValues: {
            dt_date_time: new Date(),
        },
    });
    const { getValues } = formMethods;
    const arrowRef = React.useRef(null);

    const { refs, floatingStyles, context } = useFloating({
        open: createBill.isPopper,
        onOpenChange: (open) => {
            if (!open) handleOnNo();
        },
        middleware: [
            offset(8),
            flip({ fallbackAxisSideDirection: 'end', padding: 5 }),
            shift({ padding: 5 }),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });

    const dismiss = useDismiss(context);
    const role = useRole(context);
    const { getFloatingProps } = useInteractions([dismiss, role]);

    React.useEffect(() => {
        if (createBill.referenceElement) {
            refs.setReference(createBill.referenceElement);
        }
    }, [createBill.referenceElement, refs]);

    if (!createBill.isPopper) return null;

    const handleYesClick = () => {
        const vValue = getValues();
        handleOnYes(vValue?.dt_date_time ?? null);
    };

    return (
        <FormProvider {...formMethods}>
            <FloatingFocusManager context={context} modal={false}>
                <div
                    style={{ zIndex: 99999999, ...floatingStyles, width: '250px' }}
                    ref={refs.setFloating}
                    {...getFloatingProps()}
                >
                    <FloatingArrow ref={arrowRef} context={context} fill="#c7dff7" />
                    <Card
                        variant="soft"
                        color="primary"
                        sx={{
                            width: '230px',
                            zIndex: '9999999999',
                            display: 'flex',
                            justifyContent: 'center',
                        }}
                    >
                        <CardContent>
                            <Grid container>
                                <Grid xs={12}>
                                    <Typography level="body-sm">
                                        {'Are you sure would you like to create bill??'}
                                    </Typography>
                                </Grid>
                                <Grid xs={12}>
                                    <DateTimePickerRF name="dt_date_time" label={"Billing Date Time"}></DateTimePickerRF>
                                </Grid>
                            </Grid>
                        </CardContent>
                        <CardActions sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Button
                                size="sm"
                                onClick={handleOnNo}
                                color="danger"
                                variant="soft"
                                startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                            >
                                No
                            </Button>
                            <Button
                                size="sm"
                                loading={isLoading}
                                onClick={handleYesClick}
                                startDecorator={<DoneIcon sx={iconSize_15px} />}
                            >
                                Yes
                            </Button>
                        </CardActions>
                    </Card>
                </div>
            </FloatingFocusManager>
        </FormProvider>
    );
};

export default React.memo(Dms_sample_collection_createbill_floating_sgm);
Dms_sample_collection_createbill_floating_sgm.displayName = 'Dms_sample_collection_createbill_floating_sgm';