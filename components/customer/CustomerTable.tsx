import { useMemo, useState } from "react";
import type { BillingCustomer } from "../../lib/billing-types";
import CustomerRow from "./CustomerRow";
import { getStatus } from "../../lib/date-utils";

type FilterType =
  | "ALL"
  | "EXPIRING_TODAY"
  | "EXPIRING_YESTERDAY"
  | "EXPIRED_LAST_7_DAYS"
  | "EXPIRED";

type Props = {
  customers: BillingCustomer[];
  onRefresh?: () => void | Promise<void>;
};

const FILTERS = [
  { key: "ALL", label: "All" },
  { key: "EXPIRING_TODAY", label: "Expiring Today" },
  { key: "EXPIRING_YESTERDAY", label: "Expiring Yesterday" },
  { key: "EXPIRED_LAST_7_DAYS", label: "Expired in Last 7 Days" },
  { key: "EXPIRED", label: "Expired" },
] as const;

const CustomerTable: React.FC<Props> = ({ customers, onRefresh }) => {
  const [filter, setFilter] = useState<FilterType>("ALL");

  const filtered = useMemo(() => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    return customers.filter((c) => {
      if (!c.renewalDate) return false;

      const renewal = new Date(c.renewalDate);
      const status = getStatus(c.renewalDate, c.planValidity);

      const diffDays = Math.floor(
        (today.getTime() - renewal.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (filter === "EXPIRING_TODAY") {
        return renewal.toDateString() === today.toDateString();
      }

      if (filter === "EXPIRING_YESTERDAY") {
        return renewal.toDateString() === yesterday.toDateString();
      }

      if (filter === "EXPIRED_LAST_7_DAYS") {
        return status === "EXPIRED" && diffDays <= 7;
      }

      if (filter === "EXPIRED") {
        return status === "EXPIRED";
      }

      return true;
    });
  }, [customers, filter]);

  return (
    <div>
      {/* FILTERS */}
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`filter-btn ${
              filter === f.key ? "filter-active" : ""
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <table className="billing-table">
        <thead>
          <tr>
            <th>Action</th>
            <th>Customer</th>
            <th>Mobile</th>
            <th>Plan</th>
            <th>Expiry</th>
            <th>Due</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((c) => (
            <CustomerRow
              key={c.id}
              c={c}
              onRefresh={onRefresh}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;