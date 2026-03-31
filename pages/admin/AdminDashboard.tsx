import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AdminDashboard() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    due: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const { data, error } = await supabase
      .from("billing_customers")
      .select("*");

    if (error) {
      console.error(error);
      return;
    }

    setCustomers(data || []);

    const total = data?.length || 0;
    const active = data?.filter((c) => c.total_due === 0).length || 0;
    const due =
      data?.reduce((sum, c) => sum + (c.total_due || 0), 0) || 0;

    setStats({ total, active, due });
  }

  const filtered = customers.filter((c) =>
    c.customer_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Admin Dashboard</h2>

      <div style={styles.cards}>
        <Card title="Total Users" value={stats.total} />
        <Card title="Active Users" value={stats.active} color="#10b981" />
        <Card title="Total Due ₹" value={stats.due} color="#ef4444" />
      </div>

      <input
        placeholder="Search customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.table}>
        <div style={styles.header}>
          <span>Name</span>
          <span>Mobile</span>
          <span>Renewal</span>
          <span>Due</span>
        </div>

        {filtered.map((c) => (
          <div key={c.id} style={styles.row}>
            <span>{c.customer_name}</span>
            <span>{c.mobile_number}</span>
            <span>
              {c.renewal_date
                ? new Date(c.renewal_date).toLocaleDateString("en-GB")
                : "-"}
            </span>
            <span>₹{c.total_due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Card({ title, value, color = "#6366f1" }: any) {
  return (
    <div style={{ ...styles.card, borderColor: color }}>
      <div>{title}</div>
      <h3>{value}</h3>
    </div>
  );
}

const styles: any = {
  page: { padding: 20, color: "white" },
  title: { marginBottom: 20 },
  cards: { display: "flex", gap: 10, marginBottom: 20 },
  card: { flex: 1, border: "1px solid", padding: 10, borderRadius: 8 },
  search: { padding: 10, width: "100%", marginBottom: 10 },
  table: { marginTop: 10 },
  header: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 2fr 1fr",
    fontWeight: "bold",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 2fr 1fr",
    padding: 8,
    borderBottom: "1px solid #333",
  },
};