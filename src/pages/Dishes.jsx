import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Utensils,
  X,
  Filter,
  Eye,
  Trash2,
} from "lucide-react";
import { useAppData } from "../AppDataContext";


const Dishes = () => {
  const { dishes, addDish, updateDish, deleteDish } = useAppData();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedDish, setSelectedDish] = useState("");

  const [form, setForm] = useState("fdfgdg");

  const filteredDishes = dishes.filter((dish) => {
    const matchesSearch = dish.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const openAddModal = () => {
    setShowModal(true);
  };

  const openEditModal = (dish) => {
    setSelectedDish(dish);
    setForm(dish);
    setShowEditModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (dishes.includes(form)) {
      alert("Dish Already Exists !!!");
    } else {
      addDish(form);
      setShowModal(false);
      setForm("");
    }
  };

  const editSubmit = (e) => {
    e.preventDefault();
    if (dishes.includes(form)) {
      alert("Dish Already Exists !!!");
    } else {
      updateDish(selectedDish, form);
      setShowEditModal(false);
      setForm("");
    }
  };

  const handleDelete = (dish) => {
    const isConfirm = confirm("Are you sure? you want to delete Dish");
    if (!isConfirm) return;
    if (isConfirm) {
      // console.log(name)
      deleteDish(dish);
    }

  };
  return (
    <div className="dishes-page">
      <div className="page-heading">
        <div>
          <h4>Dishes</h4>
          <p>Manage dishes for each hotel.</p>
        </div>

        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={18} /> Add Dish
        </button>
      </div>

      <div className="content-card">
        <div className="hotel-toolbar">
          <div>
            <h5>All Dishes</h5>
            <p>{dishes.length} dishes registered</p>
          </div>

          <div className="dish-filters">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle mb-0">
            <thead>
              <tr>
                <th>Dish Name</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDishes.map((dish) => (
                <tr>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="hotel-table-icon">
                        <Utensils size={17} />
                      </div>
                      <span className="fw-semibold">{dish}</span>
                    </div>
                  </td>

                  <td>
                    <div className="d-flex justify-content-end gap-2">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="action-btn"
                          title="Edit"
                          onClick={() => openEditModal(dish)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="action-btn text-danger"
                          title="Delete"
                          onClick={() => handleDelete(dish)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDishes.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    No dishes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div
          className="custom-modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h5>{selectedDish ? "Edit Dish" : "Add New Dish"}</h5>
                <p>Enter the dish information below.</p>
              </div>

              <button
                className="action-btn"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Dish Name *</label>
                <input
                  className="form-control"
                  placeholder="Enter dish name"
                  value={form.name}
                  onChange={(e) => setForm(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-primary">
                  {selectedDish ? "Save Changes" : "Add Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && (
        <div
          className="custom-modal-backdrop"
          onClick={() => setShowEditModal(false)}
        >
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h5>{selectedDish ? "Edit Dish" : "Add New Dish"}</h5>
                <p>Enter the dish information below.</p>
              </div>

              <button
                className="action-btn"
                onClick={() => setShowEditModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={editSubmit}>
              <div className="mb-3">
                <label className="form-label">Dish Name *</label>
                <input
                  className="form-control"
                  placeholder="Enter dish name"
                  value={form}
                  onChange={(e) => setForm(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-primary">
                  {selectedDish ? "Save Changes" : "Add Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dishes;
