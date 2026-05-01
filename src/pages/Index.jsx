import { useEffect, useState } from "react";
import "./Dashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1";

function Index() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  function getData() {
    setLoading(true);
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setStocks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error:", err);
        setLoading(false);
      });
  }

  useEffect(() => {
    getData();

    const interval = setInterval(() => {
      getData();
    }, 10000); // auto refresh every 10 sec

    return () => clearInterval(interval);
  }, []);

  const filtered = stocks.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // Chart data
  const chartData = filtered.map((coin) => ({
    name: coin.symbol.toUpperCase(),
    price: coin.current_price,
  }));

  return (
    <div className="container">
      <h1>📈 Crypto Dashboard</h1>
      <p className="subtitle">Live market prices</p>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search coin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />
        <button onClick={getData} className="refresh-btn">
          🔄 Refresh
        </button>
      </div>

      {/* 🔥 CHART */}
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#4ade80"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <table className="stock-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Logo</th>
              <th>Name</th>
              <th>Symbol</th>
              <th>Price (USD)</th>
              <th>24h Change</th>
              <th>Market Cap</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((stock, index) => (
              <tr key={stock.id}>
                <td>{index + 1}</td>
                <td>
                  <img src={stock.image} alt={stock.name} width="30" />
                </td>
                <td>{stock.name}</td>
                <td>{stock.symbol.toUpperCase()}</td>
                <td>${stock.current_price.toLocaleString()}</td>
                <td
                  className={
                    stock.price_change_percentage_24h >= 0
                      ? "green"
                      : "red"
                  }
                >
                  {stock.price_change_percentage_24h.toFixed(2)}%
                </td>
                <td>${stock.market_cap.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Index;