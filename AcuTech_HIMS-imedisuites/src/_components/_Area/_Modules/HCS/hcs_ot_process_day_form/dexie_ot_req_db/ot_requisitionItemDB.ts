
import Dexie, { type EntityTable } from 'dexie';
import { IBillingItemWithUom } from '../dexie_ot_req_hooks/Iuse_ot_Reqitems';



const AllOTReqItemDB = new Dexie('AllOTRequisitionItemDB') as Dexie & {
    allOTReqItems: EntityTable<IBillingItemWithUom, 'id'>;
};

AllOTReqItemDB.version(1).stores({
    allOTReqItems: '++id, item_id, item_name'
});

export { AllOTReqItemDB };

