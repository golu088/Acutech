import Dexie, { type EntityTable } from 'dexie';
import { IBillingItemWithUom } from '../Ibms_billing';


const AllBillingItemDB = new Dexie('AllBillingItemDB') as Dexie & {
  allBillingItems: EntityTable<IBillingItemWithUom,'id'>;
};

AllBillingItemDB.version(1).stores({
  allBillingItems: '++id, item_id, item_name'
});

export { AllBillingItemDB };

