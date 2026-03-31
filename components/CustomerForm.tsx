import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Plan = {
  id: string;
  plan_name: string;
  price: number;
  validity_days: number;
};

type Props = {
  onSuccess?: () => void;
  existingCustomer?: any; // for future edit
};

export default function CustomerForm({ onSuccess, existingCustomer }: Props) {
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    if (existingCustomer) {
      setCustomerName(existingCustomer.customer_name);
      setMobileNumber(existingCustomer.mobile_number);
    }
  }, [existingCustomer]);

  async function fetchPlans() {
    const { data, error } = await supabase
      .from("billing_plans")
      .select("*")
      .order("price", { ascending: true });

    if (!error && data) {
      setPlans(data);
    }
  }

  async function handleSubmit() {
    if (!customerName || !mobileNumber || !selectedPlan) {
      alert("Fill all fields");
      return;
    }

    const plan = plans.find((p) => p.id === selectedPlan);
    if (!plan) return;

    setLoading(true);

    const today = new Date();
    const renewalDate = new Date();
    renewalDate.setDate(today.getDate() + plan.validity_days);

    const { error } = await supabase.from("billing_customers").insert([
      {
        customer_name: customerName,
        mobile_number: mobileNumber,
        renewal_date: renewalDate.toISOString(),
        payment_date: today.toISOString(),
        total_due: 0,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Error saving customer");
      console.error(error);
      return;
    }

    alert("Customer added");

    onSuccess?.();

    // reset form
    setCustomerName("");
    setMobileNumber("");
    setSelectedPlan("");
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Add Customer</h3>

      <input
        style={styles.input}
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Mobile Number"
        value={mobileNumber}
        onChange={(e) => setMobileNumber(e.target.value)}
      />

      <select
        style={styles.input}
        value={selectedPlan}
        onChange={(e) => setSelectedPlan(e.target.value)}
      >
        <option value="">Select Plan</option>
        {plans.map((plan) => (
          <option key={plan.id} value={plan.id}>
            {plan.plan_name} - ₹{plan.price}
          </option>
        ))}
      </select>

      <button style={styles.button} onClick={handleSubmit} disabled={loading}>
        {loading ? "Saving..." : "Save Customer"}
      </button>
    </div>
  );
}

const styles: any = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: {
    marginBottom: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },
};