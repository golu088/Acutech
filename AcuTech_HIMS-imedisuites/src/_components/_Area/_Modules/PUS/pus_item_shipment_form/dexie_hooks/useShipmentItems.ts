
import { useLiveQuery } from 'dexie-react-hooks';
import { IShipmentItemWithUom } from '../Ipus_item_shipment_form';
import { AllShipmentItemDb } from '../dexie_db/ShipmentItemDB';

interface IItemsInsert {
  action?: string
  res?: string | number | JSON | undefined;
}

export const useShipmentItems = () => {

  let result: IItemsInsert = {};
  const addShipmentItems = async (data?: IShipmentItemWithUom[]) => {

    try {
      const res = await AllShipmentItemDb.allBillingItems.bulkAdd(data ?? []);
      result = { action: 'success', res: res }
    } catch (e) {
      result = { action: 'error', res: undefined }
    }
    return result;
  };

  const getShipmentItems: IShipmentItemWithUom[] = useLiveQuery(() =>
    AllShipmentItemDb.allBillingItems.toArray()
  ) as IShipmentItemWithUom[]

  const clearShipmentItems = async () => {
    await AllShipmentItemDb?.allBillingItems.clear();
  }

  const countShipmentItems = async (): Promise<number> => {
    return await AllShipmentItemDb?.allBillingItems.count();
  }

  return {
    addShipmentItems: addShipmentItems,
    getShipmentItems: getShipmentItems,
    clearShipmentItems: clearShipmentItems,
    countShipmentItems: countShipmentItems
  };

}