import { useEffect, useState } from "react";
import { AlertCircle, Search } from "lucide-react";
import api from "../../api/axios";
import Pagination from "../../components/Pagination";
import { formatPrice, getErrorMessage } from "../../utils/helpers";

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setError("");
      try {
        const response = await api.get("/api/admin/customers", { params: { search, page, limit: 20 } });
        if (active) setData(response.data);
      } catch (err) {
        if (active) setError(getErrorMessage(err, "Couldn't load customers."));
      }
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [search, page]);

  return (
    <>
      <div className="admin-page-header">
        <div><p className="admin-eyebrow">Accounts</p><h1>Customers</h1></div>
        <label className="admin-search"><Search size={17}/><span className="sr-only">Search customers</span><input type="search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search name or email"/></label>
      </div>
      {error && <p role="alert" className="admin-alert"><AlertCircle size={18}/>{error}</p>}
      {!data ? <div className="admin-table-skeleton"/> : data.customers.length ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Customer</th><th>Email</th><th>Joined</th><th>Orders</th><th>Revenue contributed</th><th>Last order</th></tr></thead>
            <tbody>{data.customers.map((customer) => (
              <tr key={customer._id}>
                <td><strong>{customer.name}</strong></td>
                <td>{customer.email}</td>
                <td>{new Date(customer.createdAt).toLocaleDateString("en-IN")}</td>
                <td>{customer.orderCount}</td>
                <td>{formatPrice(customer.spent)}</td>
                <td>{customer.lastOrderAt ? new Date(customer.lastOrderAt).toLocaleDateString("en-IN") : "Never"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <p className="admin-empty">No customers match this search.</p>}
      {data && <Pagination page={page} totalPages={data.pages} onChange={setPage}/>}
    </>
  );
}
