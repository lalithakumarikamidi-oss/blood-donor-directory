import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:8080/api/donors";

const emptyForm = {
  name: "",
  bloodGroup: "",
  city: "",
  phone: "",
  lastDonationDate: "",
  available: true,
};

function App() {
  const [donors, setDonors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [filterGroup, setFilterGroup] = useState("");
  const [searchCity, setSearchCity] = useState("");

  // READ: get all donors from backend
  const loadDonors = () => {
    axios
      .get(API_URL)
      .then((res) => {
        setDonors(res.data);
        setError("");
      })
      .catch(() => setError("Cannot connect to backend. Is Spring Boot running?"));
  };

  // runs once when the page opens
  useEffect(() => {
    loadDonors();
  }, []);

  // updates the form state when user types
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // CREATE or UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.bloodGroup || !form.city.trim()) {
      setError("Name, blood group and city are required.");
      return;
    }
    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    const data = { ...form, lastDonationDate: form.lastDonationDate || null };

    const request = editId
      ? axios.put(`${API_URL}/${editId}`, data) // UPDATE
      : axios.post(API_URL, data); // CREATE

    request
      .then(() => {
        setForm(emptyForm);
        setEditId(null);
        setError("");
        loadDonors();
      })
      .catch(() => setError("Could not save. Check the backend."));
  };

  // fill the form with the donor's data for editing
  const handleEdit = (donor) => {
    setForm({
      name: donor.name,
      bloodGroup: donor.bloodGroup,
      city: donor.city,
      phone: donor.phone,
      lastDonationDate: donor.lastDonationDate || "",
      available: donor.available,
    });
    setEditId(donor.id);
    window.scrollTo(0, 0);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditId(null);
    setError("");
  };

  // DELETE
  const handleDelete = (id) => {
    if (window.confirm("Delete this donor?")) {
      axios
        .delete(`${API_URL}/${id}`)
        .then(() => loadDonors())
        .catch(() => setError("Could not delete. Check the backend."));
    }
  };

  // FILTER: show only donors matching blood group and city
  const filteredDonors = donors.filter(
    (d) =>
      (filterGroup === "" || d.bloodGroup === filterGroup) &&
      d.city.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Blood Donor Directory</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="form">
        <h2>{editId ? "Edit Donor" : "Add New Donor"}</h2>

        <input
          name="name"
          placeholder="Donor name"
          value={form.name}
          onChange={handleChange}
        />

        <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
          <option value="">Select blood group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone (10 digits)"
          value={form.phone}
          onChange={handleChange}
        />

        <label>
          Last donation date:
          <input
            type="date"
            name="lastDonationDate"
            value={form.lastDonationDate}
            onChange={handleChange}
          />
        </label>

        <label className="check">
          <input
            type="checkbox"
            name="available"
            checked={form.available}
            onChange={handleChange}
          />
          Available to donate
        </label>

        <div className="buttons">
          <button type="submit" className="btn-save">
            {editId ? "Update Donor" : "Add Donor"}
          </button>
          {editId && (
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2>All Donors ({filteredDonors.length})</h2>

      <div className="filters">
        <select value={filterGroup} onChange={(e) => setFilterGroup(e.target.value)}>
          <option value="">All blood groups</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>
        <input
          placeholder="Search by city"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>City</th>
            <th>Phone</th>
            <th>Last Donation</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredDonors.length === 0 ? (
            <tr>
              <td colSpan="7">No donors found.</td>
            </tr>
          ) : (
            filteredDonors.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.bloodGroup}</td>
                <td>{d.city}</td>
                <td>{d.phone}</td>
                <td>{d.lastDonationDate || "-"}</td>
                <td>
                  <span className={d.available ? "badge green" : "badge red"}>
                    {d.available ? "Available" : "Not Available"}
                  </span>
                </td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(d)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(d.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;