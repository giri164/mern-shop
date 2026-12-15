import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";
import StarRating from "./StarRating";
import {
  formatPrice,
  getProductImage,
  getProductStock,
} from "../utils/helpers";
export default function ProductCard({ product: p }) {
  const stock = getProductStock(p);
  return (
    <Link
      to={"/product/" + (p._id ?? p.id)}
      className="block bg-white rounded-xl shadow-card overflow-hidden hover:shadow-lg"
    >
      <div className="aspect-square">
        <ProductImage src={getProductImage(p)} alt={p.name} iconSize={88} />
      </div>
      <div className="p-4">
        <small>
          {p.brand} · <StarRating value={p.rating} /> ({p.numReviews || 0})
        </small>
        <h3 className="font-semibold my-2">{p.name}</h3>
        <strong>{formatPrice(p.price)}</strong>
        <p className={stock ? "text-success text-sm" : "text-danger text-sm"}>
          {stock > 5
            ? "In stock"
            : stock
              ? "Only " + stock + " left"
              : "Out of stock"}
        </p>
        <span className="block text-primary mt-3 font-semibold">
          View details →
        </span>
      </div>
    </Link>
  );
}
