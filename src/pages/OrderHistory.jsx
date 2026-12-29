
import { useMemo, useState } from "react";
import {
  Search,
  FileDown,
  CalendarDays,
  Hotel,
  Eye,
  X,
  Filter,
} from "lucide-react";

const hotels = [
  { id: 1, name: "Royal Hotel" },
  { id: 2, name: "Grand Palace" },
  { id: 3, name: "City Restaurant" },
  { id: 4, name: "Food Court" },
];

const sampleOrders = [
  {
    id: 1,
    hotelId: 1,
    date: "2026-12-28",
    dishes: [
      { name: "Chicken Biryani", quantity: "15", unit: "kg" },
      { name: "Mutton Biryani", quantity: "8", unit: "kg" },
      { name: "Chicken 65", quantity: "2500", unit: "g" },
    ],
    status: "Completed",
  },
  {
    id: 2,
    hotelId: 2,
    date: "2026-12-28",
    dishes: [
      { name: "Veg Biryani", quantity: "10", unit: "kg" },
      { name: "Paneer Curry", quantity: "5", unit: "kg" },
    ],
    status: "Completed",
  },
  {
    id: 3,
    hotelId: 3,
    date: "2026-12-27",
    dishes: [
      { name: "Fish Fry", quantity: "3000", unit: "g" },
      { name: "Dalcha", quantity: "12", unit: "kg" },
    ],
    status: "Completed",
  },
  {
    id: 4,
    hotelId: 4,
    date: "2026-12-26",
    dishes: [
      { name: "Chicken Curry", quantity: "20", unit: "kg" },
    ],
    status: "Completed",
  },
];

const OrderHistory = () => {
  const [orders] = useState(sampleOrders);
  const [search, setSearch] = useState("");
  const [hotelFilter, setHotelFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const getHotelName = (id) =>
    hotels.find((hotel) => hotel.id === id)?.name || "Unknown Hotel";

  const years = useMemo(() => {
    return [...new Set(orders.map((order) => order.date.slice(0, 4)))].sort(
      (a, b) => b.localeCompare(a)
    );
  }, [orders]);

  const filteredOrders = orders.filter((order) => {
    const hotelName = getHotelName(order.hotelId).toLowerCase();

    const matchesSearch =
      hotelName.includes(search.toLowerCase()) ||
      order.dishes.some((dish) =>
        dish.name.toLowerCase().includes(search.toLowerCase())
      );

    const matchesHotel =
      hotelFilter === "all" || order.hotelId === Number(hotelFilter);

    const matchesMonth =
      monthFilter === "all" || order.date.slice(5, 7) === monthFilter;

    const matchesYear =
      yearFilter === "all" || order.date.slice(0, 4) === yearFilter;

    const matchesDate = !dateFilter || order.date === dateFilter;

    return (
      matchesSearch &&
      matchesHotel &&
      matchesMonth &&
      matchesYear &&
      matchesDate
    );
  });

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const downloadPDF = async (order) => {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;

    const doc = new jsPDF();
    const hotelName = getHotelName(order.hotelId);

    doc.setFontSize(20);
    doc.text("Hotel Daily Order", 14, 20);

    doc.setFontSize(11);
    doc.text(`Hotel: ${hotelName}`, 14, 32);
    doc.text(`Order Date: ${formatDate(order.date)}`, 14, 40);

    autoTable(doc, {
      startY: 48,
      head: [["S.No", "Dish Name", "Quantity", "Unit"]],
      body: order.dishes.map((dish, index) => [
        index + 1,
        dish.name,
        dish.quantity,
        dish.unit.toUpperCase(),
      ]),
      theme: "grid",
      headStyles: { fillColor: [49, 94, 251] },
    });

    doc.save(
      `${hotelName.replace(/[^a-z0-9]/gi, "-")}-${order.date}.pdf`
    );
  };

  return (
    <div className="history-page">
      <div className="page-heading">
        <div>
          <h4>Order History</h4>
          <p>View and download previous hotel orders.</p>
        </div>

        <span className="history-total">
          {filteredOrders.length} Orders
        </span>
      </div>

      <div className="content-card">
        <div className="history-toolbar">
          <div>
            <h5>All Orders</h5>
            <p>Search and filter your order records.</p>
          </div>

          <div className="search-box history-search">
            <Search size={18} />
            <input
              placeholder="Search hotel or dish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="history-filters">
          <div className="history-filter-item">
            <Hotel size={16} />
            <select
              value={hotelFilter}
              onChange={(e) => setHotelFilter(e.target.value)}
            >
              <option value="all">All Hotels</option>
              {hotels.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>

          <div className="history-filter-item">
            <Filter size={16} />
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
            >
              <option value="all">All Months</option>
              {Array.from({ length: 12 }, (_, i) => {
                const month = String(i + 1).padStart(2, "0");
                return (
                  <option key={month} value={month}>
                    {new Date(2000, i).toLocaleString("en", {
                      month: "long",
                    })}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="history-filter-item">
            <CalendarDays size={16} />
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
            >
              <option value="all">All Years</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <input
            type="date"
            className="form-control history-date-filter"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />

          <button
            className="btn btn-light clear-filters-btn"
            onClick={() => {
              setSearch("");
              setHotelFilter("all");
              setMonthFilter("all");
              setYearFilter("all");
              setDateFilter("");
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="history-order-list">
          {filteredOrders.map((order) => (
            <div className="history-order-card" key={order.id}>
              <div className="history-order-main">
                <div className="history-hotel-icon">
                  <Hotel size={21} />
                </div>

                <div className="history-order-info">
                  <h6>{getHotelName(order.hotelId)}</h6>
                  <span>
                    <CalendarDays size={13} />
                    {formatDate(order.date)}
                  </span>
                </div>
              </div>

              <div className="history-order-meta">
                <div>
                  <strong>{order.dishes.length}</strong>
                  <small>Dishes</small>
                </div>

                <span className="status-badge completed">
                  {order.status}
                </span>
              </div>

              <div className="history-order-actions">
                <button
                  className="action-btn"
                  title="View order"
                  onClick={() => setSelectedOrder(order)}
                >
                  <Eye size={17} />
                </button>

                <button
                  className="action-btn"
                  title="Download PDF"
                  onClick={() => downloadPDF(order)}
                >
                  <FileDown size={17} />
                </button>
              </div>
            </div>
          ))}

          {filteredOrders.length === 0 && (
            <div className="text-center py-5 text-muted">
              <CalendarDays size={32} className="mb-2" />
              <p>No orders found for the selected filters.</p>
            </div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <div
          className="custom-modal-backdrop"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="custom-modal history-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h5>Order Details</h5>
                <p>
                  {getHotelName(selectedOrder.hotelId)} ·{" "}
                  {formatDate(selectedOrder.date)}
                </p>
              </div>

              <button
                className="action-btn"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="table-responsive">
              <table className="table dashboard-table align-middle">
                <thead>
                  <tr>
                    <th>Dish</th>
                    <th>Quantity</th>
                    <th>Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.dishes.map((dish, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">{dish.name}</td>
                      <td>{dish.quantity}</td>
                      <td>{dish.unit.toUpperCase()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              className="btn btn-primary w-100 mt-3"
              onClick={() => downloadPDF(selectedOrder)}
            >
              <FileDown size={17} className="me-2" />
              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
