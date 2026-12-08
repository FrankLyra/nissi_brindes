export type ShippingItem = {quantity:number; weightGrams?:number; dimensionsCm?:{length:number;width:number;height:number}};
export interface ShippingService {calculateShipping(cepDestino:string,itens:ShippingItem[]):Promise<{method:string;price:number|null}[]>}
export class MockShippingService implements ShippingService {async calculateShipping(_cepDestino:string,_itens:ShippingItem[]){return [{method:'A combinar',price:null}];}}
