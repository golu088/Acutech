'use client'

import * as React from 'react'
import { Grid } from '@mui/joy'
import Sym_abdm_data_transfer_card from './Sym_abdm_data_transfer_card'
import { useQuery } from '@tanstack/react-query'
import { IGetAbdmDataUploaderCountEP } from '@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/Isym_abdm_data_upload_headerWEB'
import { GetAbdmDataUploaderCountEP } from '@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB'
import { IAAbdmDataDefaultValue } from './sym_abdm_data_transfer_section'
import { toSqlDate } from '@acutech_utils/appConstants'


interface IProps {
  onRefetchReady?: (fn: () => void) => void;
  refreshKey: string;
  onCardClick?: (statusCode: 'RTS' | 'SUBMITTED' | 'SUCCESS' | 'FAILED') => void;
  filters: IAAbdmDataDefaultValue | null
}

const Sym_abdm_data_transfer_header = ({ onRefetchReady, refreshKey, onCardClick, filters }: IProps) => {

  const { data: status, isLoading, refetch } = useQuery<IGetAbdmDataUploaderCountEP>({
    queryKey: ['sym_abdm_data_transfer_count', filters?.ref_id],
    queryFn: async () => {
      console.log('refresh----');

      const jsonFilter = {
        abdm_status: filters?.ddl_status_code,
        bill_type: filters?.tgl_btn_bill_type ?? 'ALL',
        from_date: toSqlDate(filters?.dt_from_date),
        to_date: toSqlDate(filters?.dt_to_date),
        only_discharge: filters?.chk_only_discharge ?? false,
        customer_id: filters?.atc_customer?.customer_id ?? 0,
        customer_location_id: filters?.atc_customer?.customer_location_id ?? 0,
      };

      const response = await GetAbdmDataUploaderCountEP(filters?.ddl_status_code ?? "RTS", 5, 1, JSON.stringify(jsonFilter));
      return response?.data;
    },
    refetchOnWindowFocus: false,
  })

  React.useEffect(() => {
    onRefetchReady?.(() => {
      refetch();
    });
  }, [refetch, onRefetchReady]);

  return (
    <Grid container spacing={2} sx={{display: 'flex', justifyContent: 'center'}}>
      <Grid xs={6} sm={4} md={3}>
        <Sym_abdm_data_transfer_card
          title="Ready To Submit"
          count={status?.rts_count ?? 0}
          color="warning"
          isLoading={isLoading}
          onClick={() => onCardClick?.('RTS')}
          bgcolor='#FFE7C2'
        />
      </Grid>

      <Grid xs={6} sm={4} md={3}>
        <Sym_abdm_data_transfer_card
          title="Submitted"
          count={status?.submitted_count ?? 0}
          color="primary"
          isLoading={isLoading}
          onClick={() => onCardClick?.('SUBMITTED')}
        />
      </Grid>

      <Grid xs={6} sm={4} md={3}>
        <Sym_abdm_data_transfer_card
          title="Success"
          count={status?.success_count ?? 0}
          color="success"
          isLoading={isLoading}
          onClick={() => onCardClick?.('SUCCESS')}
        />
      </Grid>

      <Grid xs={12} md={3}>
        <Sym_abdm_data_transfer_card
          title="Failed"
          count={status?.failed_count ?? 0}
          color="danger"
          isLoading={isLoading}
          onClick={() => onCardClick?.('FAILED')}
        />
      </Grid>
    </Grid>
  )
}

export default React.memo(Sym_abdm_data_transfer_header)
