import Dexie, { type EntityTable } from 'dexie';
import { IShipmentItemWithUom } from '../Ipus_item_shipment_form';



const AllShipmentItemDb = new Dexie('AllShipmentItemDb') as Dexie & {
  allBillingItems: EntityTable<IShipmentItemWithUom,'id'>;
};

AllShipmentItemDb.version(1).stores({
  allBillingItems: '++id, item_id, item_name'
});

export { AllShipmentItemDb };

