import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Package, PackageCheck, PackageX } from "lucide-react";
import api from "../../api/axios";
import { formatPrice, getErrorMessage } from "../../utils/helpers";

export default function AdminInventoryPage() {
  const [threshold, setThreshold] = useState("5");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const response = await api.get("/api/admin/inventory", { params: { threshold } });
      setData(response.data);
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't load inventory."));
    }
  }, [threshold]);

  useEffect(() => { load(); }, [load]);

  async function updateStock(product, stock, variantSku = "") {
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
      setError("Stock must be a whole number of at least 0.");
      return;
    }
    setBusy(`${product._id}-${variantSku}`);
    setError("");
    setNotice("");
    try {
      await api.put(`/api/admin/inventory/${product._id}`, { stock: Number(stock), variantSku });
      setNotice(`Updated ${variantSku ? `${product.name} (${variantSku})` : product.name}`);
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't update inventory."));
    } finally {
      setBusy("");
    }
  }

  return (
    <>
      <div className="admin-page-header">
        <div><p className="admin-eyebrow">Stock control</p><h1>Inventory</h1></div>
        <label className="admin-threshold">Low-stock threshold
          <input type="number" min="0" step="1" value={threshold} onChange={(e) => setThreshold(e.target.value || "0")}/>
        </label>
      </div>
      {error && <p role="alert" className="admin-alert"><AlertCircle size={18}/>{error}</p>}
      {notice && <p role="status" className="admin-notice"><PackageCheck size={18}/>{notice}</p>}
      {!data ? <div className="admin-table-skeleton"/> : (
        <>
          <div className="admin-stats admin-stats-three">
            <article className="admin-stat"><span className="admin-stat-icon indigo"><Package size={20}/></span><div><p>Products tracked</p><strong>{data.products.length}</strong></div></article>
            <article className="admin-stat"><span className="admin-stat-icon amber"><Package size={20}/></span><div><p>Low stock</p><strong>{data.lowStockCount}</strong></div></article>
            <article className="admin-stat"><span className="admin-stat-icon red"><PackageX size={20}/></span><div><p>Out of stock</p><strong>{data.outOfStockCount}</strong></div></article>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {data.products.map((product) => (
                  <StockRows key={product._id} product={product} busy={busy} threshold={Number(threshold)} onUpdate={updateStock}/>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

function StockRows({ product, busy, threshold, onUpdate }) {
  const rows = product.variants?.length
    ? product.variants.map((variant) => ({ sku: variant.sku, name: variant.name || [variant.color, variant.size].filter(Boolean).join(" / ") || variant.sku, stock: variant.stock }))
    : [{ sku: "", name: "Base product", stock: product.stock }];
  return rows.map((row) => (
    <tr key={`${product._id}-${row.sku}`}>
      <td><strong>{product.name}</strong>{row.sku && <small>{row.name}</small>}</td>
      <td>{product.category}</td>
      <td>{formatPrice(product.price)}</td>
      <td><b>{row.stock}</b></td>
      <td><span className={`admin-status ${row.stock <= 0 ? "red" : row.stock <= threshold ? "amber" : "green"}`}>{row.stock <= 0 ? "Out" : row.stock <= threshold ? "Low" : "Healthy"}</span></td>
      <td>
        <StockEditor product={product} row={row} busy={busy} onUpdate={onUpdate}/>
      </td>
    </tr>
  ));
}

function StockEditor({ product, row, busy, onUpdate }) {
  const [stock, setStock] = useState(String(row.stock));
  const id = `${product._id}-${row.sku}`;
  return (
    <div className="admin-stock-editor">
      <input aria-label={`Stock for ${product.name}`} type="number" min="0" step="1" value={stock} onChange={(e) => setStock(e.target.value)} />
      <button type="button" disabled={busy === id} onClick={() => onUpdate(product, stock, row.sku)}>{busy === id ? "Saving..." : "Save"}</button>
    </div>
  );
}
