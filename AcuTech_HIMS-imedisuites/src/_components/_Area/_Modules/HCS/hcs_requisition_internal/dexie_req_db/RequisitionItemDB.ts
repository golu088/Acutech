import { IBillingItemWithUom } from '@acutech_modules/BMS/bms_billing/Ibms_billing';
import Dexie, { type EntityTable } from 'dexie';



const AllReqItemDB = new Dexie('AllRequisitionItemDB') as Dexie & {
    allReqItems: EntityTable<IBillingItemWithUom, 'id'>;
};

AllReqItemDB.version(1).stores({
    allReqItems: '++id, item_id, item_name'
});

export { AllReqItemDB };

