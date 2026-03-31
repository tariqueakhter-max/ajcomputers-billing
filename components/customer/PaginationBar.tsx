export default function PaginationBar({
  safeCurrentPage,
  totalPages,
  setCurrentPage,
  filteredCustomers,
  pageSize,
}: any) {
  return (
    <div
      style={{
        marginTop: 16,
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
      }}
    >
      <div style={{ color: "#ccc", fontWeight: 700 }}>
        Showing{" "}
        {filteredCustomers.length === 0
          ? 0
          : (safeCurrentPage - 1) * pageSize + 1}{" "}
        - {Math.min(safeCurrentPage * pageSize, filteredCustomers.length)} of{" "}
        {filteredCustomers.length}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setCurrentPage((p: number) => Math.max(1, p - 1))}>
          Prev
        </button>

        <div>
          Page {safeCurrentPage} / {totalPages}
        </div>

        <button onClick={() => setCurrentPage((p: number) => Math.min(totalPages, p + 1))}>
          Next
        </button>
      </div>
    </div>
  );
}