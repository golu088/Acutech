

import { useLiveQuery } from 'dexie-react-hooks';

import { IBillingItemWithUom } from './Iuse_ot_Reqitems';
import { AllOTReqItemDB } from '../dexie_ot_req_db/ot_requisitionItemDB';

interface IItemsInsert {
    action?: string
    res?: string | number | JSON | undefined;
}

export const Use_ot_ReqItems = () => {

    let result: IItemsInsert = {};
    const addOTReqItems = async (data?: IBillingItemWithUom[]) => {

        try {
            const res = await AllOTReqItemDB.allOTReqItems.bulkAdd(data ?? []);
            result = { action: 'success', res: res }
        } catch (e) {
            result = { action: 'error', res: undefined }
        }
        return result;
    };

    const getOTReqItems: IBillingItemWithUom[] = useLiveQuery(() =>
        AllOTReqItemDB.allOTReqItems.toArray()
    ) as IBillingItemWithUom[]

    const clearOTReqItems = async () => {
        await AllOTReqItemDB?.allOTReqItems.clear();
    }

    const countOTReqItems = async (): Promise<number> => {
        return await AllOTReqItemDB?.allOTReqItems.count();
    }

    return {
        addOTReqItems: addOTReqItems,
        getOTReqItems: getOTReqItems,
        clearOTReqItems: clearOTReqItems,
        countOTReqItems: countOTReqItems
    };

}