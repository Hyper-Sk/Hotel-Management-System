import {
  Hotel,
  ClipboardList,
  Utensils,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import { useAppData } from "../AppDataContext";

const Dashboard = () => {
  const {  dishes, hotels} = useAppData();

  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  // let stats = []

  const stats = [
    {
      title: "Total Hotels",
      value: "12",
      note: "Registered hotels",
      icon: Hotel,
      color: "blue",
    },
    {
      title: "Today's Orders",
      value: "08",
      note: "Orders created today",
      icon: ClipboardList,
      color: "green",
    },
    {
      title: "Total Dishes",
      value: "86",
      note: "Available dishes",
      icon: Utensils,
      color: "orange",
    },
    {
      title: "This Month",
      value: "124",
      note: "Orders this month",
      icon: CalendarDays,
      color: "purple",
    },
  ];

  const recentOrders = [
    { hotel: "Royal Hotel", date: "28 Dec 2026", dishes: 12 },
    { hotel: "Grand Palace", date: "28 Dec 2026", dishes: 8 },
    { hotel: "City Restaurant", date: "27 Dec 2026", dishes: 15 },
    { hotel: "Food Court", date: "27 Dec 2026", dishes: 10 },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h4>Dashboard</h4>
          <p>Here's what's happening with your orders.</p>
        </div>

        <span className="today-date">{today}</span>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div className={`stat-icon purple`}>
                <Hotel size={21} />
              </div>
              <ArrowUpRight size={17} className="text-muted" />
            </div>

            <h3>{hotels.length}</h3>
            <h6>Hotels</h6>
            {/* <small>ggg</small> */}
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div className={`stat-icon green`}>
                <ClipboardList size={21} />
              </div>
              <ArrowUpRight size={17} className="text-muted" />
            </div>

            <h3>{dishes.length}</h3>
            <h6>Dishes</h6>
            {/* <small>ggg</small> */}
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12">
          <div className="content-card">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5>Recent Orders</h5>
                <p>Latest hotel orders</p>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table dashboard-table align-middle">
                <thead>
                  <tr>
                    <th>Hotel Name</th>
                    <th>Order Date</th>
                    <th>Total Dishes</th>
                    {/* <th>Status</th> */}
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.map((order, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">{order.hotel}</td>
                      <td>{order.date}</td>
                      <td>{order.dishes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
