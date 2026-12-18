import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import HeroCarousel from "../components/home/HeroCarousel";
import ProductRail, { RailFrame } from "../components/home/ProductRail";
import {
  BrandWall,
  CategoryCircles,
  DealsOfTheDay,
  OfferTicker,
  PromoTiles,
  TrustStrip,
} from "../components/home/HomeSections";
import Listing from "../components/listing/Listing";
import { useAuth } from "../context/AuthContext";
import { productId } from "../utils/catalog";

const LISTING_KEYS = [
  "search",
  "category",
  "brand",
  "tag",
  "minPrice",
  "maxPrice",
  "rating",
  "inStock",
  "sort",
  "page",
];

function readRecentIds() {
  try {
    return JSON.parse(localStorage.getItem("shopnest_recent") || "[]");
  } catch {
    return [];
  }
}

function RecentlyViewed() {
  const { user } = useAuth();
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const ids = readRecentIds();
        if (user) {
          if (ids.length) await api.post("/api/recent/sync", { productIds: ids });
          const { data } = await api.get("/api/recent");
          if (active) setRecent(data.products || []);
        } else {
          const rows = await Promise.all(
            ids.slice(0, 10).map((id) =>
              api
                .get(`/api/products/${id}`)
                .then(({ data }) => data.product ?? data)
                .catch(() => null),
            ),
          );
          if (active) setRecent(rows.filter(Boolean));
        }
      } catch {
        if (active) setRecent([]);
      }
    })();
    return () => {
      active = false;
    };
  }, [user]);

  if (!recent.length) return null;
  return (
    <RailFrame title="Recently viewed" subtitle="Pick up where you left off" count={recent.length}>
      {recent.slice(0, 10).map((product) => (
        <div key={productId(product)} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[19%]">
          <ProductCard product={product} compact />
        </div>
      ))}
    </RailFrame>
  );
}

function Storefront() {
  return (
    <>
      <OfferTicker />
      <div className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-8">
        <HeroCarousel />
        <CategoryCircles />
        <DealsOfTheDay />
        <PromoTiles />
        <ProductRail
          title="Bestsellers"
          accent="Loved by shoppers"
          subtitle="The products everyone keeps coming back for"
          params={{ tag: "Bestseller", sort: "popularity" }}
          viewAll="/?tag=Bestseller"
        />
        <ProductRail title="Top-rated makeup" accent="Beauty" params={{ category: "Makeup", sort: "rating" }} viewAll="/?category=Makeup&sort=rating" />
        <BrandWall />
        <ProductRail title="New launches" accent="Just landed" subtitle="Fresh drops across beauty, tech and fashion" params={{ tag: "New", sort: "newest" }} viewAll="/?tag=New&sort=newest" />
        <ProductRail title="Everything under Rs.499" accent="Pocket-friendly" params={{ maxPrice: 499, sort: "rating" }} viewAll="/?maxPrice=499&sort=rating" />
        <ProductRail title="Skincare that works" accent="Skin" params={{ category: "Skincare", sort: "popularity" }} viewAll="/?category=Skincare" />
        <ProductRail title="Gadgets you'll love" accent="Tech" params={{ category: "Audio", sort: "rating" }} viewAll="/?category=Audio" />
        <ProductRail title="Wellness picks" accent="Feel good" params={{ category: "Wellness", sort: "popularity" }} viewAll="/?category=Wellness" />
        <RecentlyViewed />
        <TrustStrip />
      </div>
    </>
  );
}

export default function Home() {
  const [params] = useSearchParams();
  const listing = LISTING_KEYS.some((key) => params.get(key));
  return listing ? <Listing /> : <Storefront />;
}
