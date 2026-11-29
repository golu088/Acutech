import { IBillingItemWithUom } from '@acutech_modules/BMS/bms_billing/Ibms_billing';
import { useLiveQuery } from 'dexie-react-hooks';
import { EpreBillingItemDB } from '../dexie_db/EpreBillingItemDB';

interface IItemsInsert {
  action?: string
  res?: string | number | JSON | undefined;
}

export const useEpreBillingItems = () => {

  let result: IItemsInsert = {};
  const addBillingItems = async (data?: IBillingItemWithUom[]) => {

    try {
      const res = await EpreBillingItemDB.allBillingItems.bulkAdd(data ?? []);
      result = { action: 'success', res: res }
    } catch (e) {
      result = { action: 'error', res: undefined }
    }
    return result;
  };

  const getBillingItems: IBillingItemWithUom[] = useLiveQuery(() =>
    EpreBillingItemDB.allBillingItems.toArray()
  ) as IBillingItemWithUom[]

  const clearBillingItems = async () => {
    await EpreBillingItemDB?.allBillingItems.clear();
  }

  const countBillingItems = async (): Promise<number> => {
    return await EpreBillingItemDB?.allBillingItems.count();
  }

  return {
    addBillingItems: addBillingItems,
    getBillingItems: getBillingItems,
    clearBillingItems: clearBillingItems,
    countBillingItems: countBillingItems
  };

}