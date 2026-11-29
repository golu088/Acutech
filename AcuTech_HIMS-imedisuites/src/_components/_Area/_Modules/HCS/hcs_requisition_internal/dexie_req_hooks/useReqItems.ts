

import { useLiveQuery } from 'dexie-react-hooks';
import { AllReqItemDB } from '../dexie_req_db/RequisitionItemDB';
import { IhcsItemWithUom } from '../Ihcs_requisition_internal_section';

interface IItemsInsert {
    action?: string
    res?: string | number | JSON | undefined;
}

export const useReqItems = () => {
    debugger

    let result: IItemsInsert = {};
    const addReqItems = async (data?: IhcsItemWithUom[]) => {

        try {
            const res = await AllReqItemDB.allReqItems.bulkAdd(data ?? []);
            console.log("res121",res)
            result = { action: 'success', res: res }
        } catch (e) {
            result = { action: 'error', res: undefined }
        }
        return result;
    };

    const getReqItems: IhcsItemWithUom[] = useLiveQuery(() =>
        AllReqItemDB.allReqItems.toArray()
    ) as IhcsItemWithUom[]

    const clearReqItems = async () => {
        await AllReqItemDB?.allReqItems.clear();
    }

    const countReqItems = async (): Promise<number> => {
        return await AllReqItemDB?.allReqItems.count();
    }

    return {
        addReqItems: addReqItems,
        getReqItems: getReqItems,
        clearReqItems: clearReqItems,
        countReqItems: countReqItems
    };

}