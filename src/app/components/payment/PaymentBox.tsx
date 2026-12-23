
import { Button } from "@/components/ui/button";
import { Lock, ShieldCheck } from "lucide-react";

function PaymentBox({ price,orderId,productId }: { price: number,orderId:string ,productId:string}) {


    return (
        <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 text-black shadow-sm">
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-2xl font-semibold tracking-tight">
                    Complete Payment
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                    Choose your preferred payment method.
                </p>
            </div>

            {/* Order Summary */}
            <div className="mb-6 rounded-xl bg-neutral-50 p-4">
                <p className="mb-3 text-sm font-medium text-neutral-500">
                    ORDER SUMMARY
                </p>

                <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold">{price}</span>
                </div>
            </div>


            {/* Pay Button */}
            <form action="/api/checkout_sessions" method="POST">
                <input type="number" defaultValue={price} name="price"  hidden/>
                <input type="text" defaultValue={orderId} name="orderId"  hidden/>
                <input type="text" defaultValue={productId} name="productId"  hidden/>
                <section>
                    <Button className="w-full" type="submit" role="link">
                        <Lock size={16} />
                        Pay
                    </Button>
                </section>
            </form>


            {/* Security Info */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-neutral-500">
                <ShieldCheck size={15} />
                Secure and encrypted payment
            </div>
        </div>
    );
}

export default PaymentBox;