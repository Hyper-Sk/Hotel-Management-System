import { useState } from "react";

import {
  Plus,
  Search,
  Pencil,
  Eye,
  X,
  Hotel,
  MapPin,
  Phone,
  Trash2,
} from "lucide-react";

import { useAppData } from "../AppDataContext";

const Hotels = () => {
  const { hotels, addHotel, updateHotel, deleteHotel } = useAppData();

  
  const [search, setSearch] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentHotel, setCurrentHotel] = useState("");
  const [form, setForm] = useState("");

  const filteredHotels = hotels.filter((hotel) =>
    hotel.toLowerCase().includes(search.toLowerCase()),
  );

  const openAddModal = () => {
    setForm("");
    setShowAddModal(true);
  };

  const openEditModal = (hotel) => {
    setCurrentHotel(hotel);
    setForm(hotel);
    setShowEditModal(true);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    console.log(currentHotel, form);
    updateHotel(currentHotel, form);
    setShowEditModal(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (hotels.includes(form)) {
      alert("Hotel Already Exist !!!");
    } else {
      addHotel(form);
      setForm("");
      setShowAddModal(false);
    }
  };

  const handleDelete = (name) => {
    const isConfirm = confirm("Are you sure? you want to delete hotel");
    if (!isConfirm) return;
    if (isConfirm) {
      // console.log(name)
      deleteHotel(name);
    }
  };

  // console.log(form);

  return (
    <div className="hotels-page">
      <div className="page-heading">
        <div>
          <h4>Hotels</h4>
          <p>Manage all your registered hotels.</p>
        </div>

        <button
          className="btn btn-primary add-hotel-btn"
          onClick={openAddModal}
        >
          <Plus size={18} /> Add Hotel
        </button>
      </div>

      <div className="content-card">
        <div className="hotel-toolbar">
          <div>
            <h5>All Hotels</h5>
            <p>{hotels.length} hotels registered</p>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search hotels..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle mb-0">
            <thead>
              <tr>
                <th>Hotel Name</th>
                {/* <th>Address</th> */}
                {/* <th>Phone</th> */}
                {/* <th>Status</th> */}
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {[...filteredHotels].reverse().map((hotel) => (
                <tr key={hotel.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="hotel-table-icon">
                        <Hotel size={18} />
                      </div>
                      <span className="fw-semibold">{hotel}</span>
                    </div>
                  </td>

                  <td>
                    <div className="d-flex justify-content-end gap-2">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="action-btn"
                          title="Edit"
                          onClick={() => openEditModal(hotel)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="action-btn text-danger"
                          title="Delete"
                          onClick={() => handleDelete(hotel)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredHotels.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    No hotels found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showEditModal && (
        <div
          className="custom-modal-backdrop"
          onClick={() => setShowEditModal(false)}
        >
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h5>Edit Hotel</h5>
                <p>Enter the hotel details below.</p>
              </div>
              <button
                className="action-btn"
                onClick={() => setShowEditModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEdit}>
              <div className="mb-3">
                <label className="form-label">Hotel Name *</label>
                <input
                  className="form-control"
                  placeholder="Enter hotel name"
                  value={form}
                  onChange={(e) => setForm(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex gap-2 justify-content-end mt-4">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddModal && (
        <div
          className="custom-modal-backdrop"
          onClick={() => setShowAddModal(false)}
        >
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h5>Add New Hotel</h5>
                <p>Enter the hotel details below.</p>
              </div>
              <button
                className="action-btn"
                onClick={() => setShowAddModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Hotel Name *</label>
                <input
                  className="form-control"
                  placeholder="Enter hotel name"
                  value={form.name}
                  onChange={(e) => setForm(e.target.value )}
                  required
                />
              </div>

              <div className="d-flex gap-2 justify-content-end mt-4">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Hotel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hotels;
