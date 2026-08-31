import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import {
  LogOut,
  PackageOpen,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { api } from "../services/api";
import { logout } from "../features/auth/authSlice";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 8;
const fetchProducts = async (page, category) =>
  (
    await api.get(category ? `/products/category/${category}` : "/products", {
      params: { limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE },
    })
  ).data;
const fetchCategories = async () =>
  (await api.get("/products/category-list")).data;

export default function DashboardPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { data: categories = [] } = useQuery({
    queryKey: ["product-categories"],
    queryFn: fetchCategories,
    staleTime: 300_000,
  });        
  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["products", category, page],
    queryFn: () => fetchProducts(page, category),
    placeholderData: (previous) => previous,
  });
  const products = useMemo(
    () =>
      data?.products?.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      ) || [],
    [data, search],
  );
  const totalPages = Math.ceil((data?.total || 100) / PAGE_SIZE);
  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <div className="brand-mark">
          <span>
            <Sparkles size={17} />
          </span>{" "}
          pulseboard
        </div>
        <div className="topbar-right">
          <span className="avatar">
            {user?.name?.slice(0, 1).toUpperCase()}
          </span>
          <span className="hidden text-sm font-semibold md:block">
            {user?.name}
          </span>
          <button
            onClick={() => dispatch(logout())}
            className="icon-button"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </header>
      <main className="dashboard-content">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Thursday, 27 August 2026</p>
            <h1 className="page-title">
              Good morning, {user?.name?.split(" ")[0] || "friend"}.
            </h1>
            <p className="mt-2 text-ink/55">
              Here’s the pulse of your workspace today.
            </p>
          </div>
          <div className="metric-chip">
            <TrendingUp size={17} />
            <span>
              Weekly momentum <b>+14.8%</b>
            </span>
          </div>
        </div>
        <section className="stats-grid">
          <Stat
            label="Tracked products"
            value="194"
            note="Across 12 categories"
          />
          <Stat
            label="Active signals"
            value="28"
            note="3 need attention"
            accent
          />
          <Stat label="Team focus" value="86%" note="Up 6% this week" />
        </section>
        <section className="mt-8">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Live catalogue</p>
              <h2>Product signals</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="search-box">
                <Search size={17} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                />
              </label>
              <label className="search-box">
                <select
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter products by category"
                  className="bg-transparent text-sm text-ink outline-none"
                >
                  <option value="">All categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <div className="product-table">
            {isLoading ? (
              <p className="p-8 text-ink/50">Loading signals...</p>
            ) : isError ? (
              <p className="p-8 text-coral">
                Could not load product signals. Try again.
              </p>
            ) : (
              products.map((product) => (
                <article className="product-row" key={product.id}>
                  <div className="product-icon">
                    <PackageOpen size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3>{product.title}</h3>
                    <p>
                      {product.category} · {product.brand || "Independent"}
                    </p>
                  </div>
                  <span className="hidden text-sm font-semibold text-ink/70 sm:block">
                    ${product.price}
                  </span>
                  <span
                    className={`signal ${product.stock > 50 ? "healthy" : "watch"}`}
                  >
                    {product.stock > 50 ? "Healthy" : "Watch"}
                  </span>
                </article>
              ))
            )}
          </div>
          {data && (
            <div className="mt-5">
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={setPage}
              />
            </div>
          )}
          {isFetching && (
            <p className="mt-3 text-right text-xs text-ink/40">
              Refreshing cached data...
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
function Stat({ label, value, note, accent }) {
  return (
    <div className={`stat-card ${accent ? "accent" : ""}`}>
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{note}</span>
    </div>
  );
}
