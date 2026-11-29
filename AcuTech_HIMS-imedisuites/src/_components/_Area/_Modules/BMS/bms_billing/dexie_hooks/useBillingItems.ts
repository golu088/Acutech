import { AllBillingItemDB } from "../dexie_db/BillingItemDB";
import { IBillingItemWithUom } from "../Ibms_billing";
import { useLiveQuery } from 'dexie-react-hooks';

interface IItemsInsert {
  action?: string
  res?: string | number | JSON | undefined;
}

export const useBillingItems = () => {

  let result: IItemsInsert = {};
  const addBillingItems = async (data?: IBillingItemWithUom[]) => {

    try {
      const res = await AllBillingItemDB.allBillingItems.bulkAdd(data ?? []);
      result = { action: 'success', res: res }
    } catch (e) {
      result = { action: 'error', res: undefined }
    }
    return result;
  };

  const getBillingItems: IBillingItemWithUom[] = useLiveQuery(() =>
    AllBillingItemDB.allBillingItems.toArray()
  ) as IBillingItemWithUom[]

  const clearBillingItems = async () => {
    await AllBillingItemDB?.allBillingItems.clear();
  }

  const countBillingItems = async (): Promise<number> => {
    return await AllBillingItemDB?.allBillingItems.count();
  }

  return {
    addBillingItems: addBillingItems,
    getBillingItems: getBillingItems,
    clearBillingItems: clearBillingItems,
    countBillingItems: countBillingItems
  };

}