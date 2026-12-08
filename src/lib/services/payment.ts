export interface PaymentService {createPayment(orderId:string,amountCents:number):Promise<{status:'pending';reference:string|null}>}
export class MockPaymentService implements PaymentService {async createPayment(_orderId:string,_amountCents:number){return {status:'pending' as const,reference:null};}}
