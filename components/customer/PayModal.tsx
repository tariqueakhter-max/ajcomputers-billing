import { supabase } from "../../lib/supabase";

export default function PayModal({ customer, onClose }: any) {
  async function pay(amount: number) {
    const newDue = (customer.total_due || 0) - amount;

    await supabase
      .from("billing_customers")
      .update({ total_due: newDue })
      .eq("id", customer.id);

    onClose();
  }

  return (
    <div>
      <h3>Pay</h3>
      <button onClick={() => pay(500)}>Pay ₹500</button>
      <button onClick={onClose}>Close</button>
    </div>
  );
}