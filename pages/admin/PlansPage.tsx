import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([]);

  useEffect(() => {
    loadPlans();
  }, []);

  async function loadPlans() {
    const { data } = await supabase
      .from("billing_plans")
      .select("*");

    setPlans(data || []);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Plans</h2>

      {plans.map((p) => (
        <div key={p.id}>
          {p.plan_name} - ₹{p.price}
        </div>
      ))}
    </div>
  );
}