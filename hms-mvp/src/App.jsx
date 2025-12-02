import { useState } from "react";
import "./App.css";

const INITIAL_PATIENTS = [
  {
    id: 1,
    name: "hamza habiballah",
    gender: "Male",
    dob: "2005-05-04",
    address: "123 Maple Street, Springfield",
    phone: "613 621 3267",
    bloodType: "A+",
  },
  {
    id: 2,
    name: "thomas lawrence",
    gender: "Male",
    dob: "2000-06-09",
    address: "456 Oak Avenue, Rivertown",
    phone: "021 2345 6789",
    bloodType: "A-",
  },
  {
    id: 3,
    name: "viktor",
    gender: "Male",
    dob: "2003-06-30",
    address: "789 Pine Road, Lakeview",
    phone: "021 3456 7890",
    bloodType: "B+",
  },
];

function App() {
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    dob: "",
    address: "",
    phone: "",
    bloodType: "",
  });

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.gender || !formData.dob) {
      alert("Please fill in Name, Gender, and Date of Birth.");
      return;
    }

    const newPatient = {
      id: patients.length + 1,
      ...formData,
    };

    setPatients((prev) => [...prev, newPatient]);
    setFormData({
      name: "",
      gender: "",
      dob: "",
      address: "",
      phone: "",
      bloodType: "",
    });
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      gender: "",
      dob: "",
      address: "",
      phone: "",
      bloodType: "",
    });
    setIsFormOpen(false);
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="app">
      {/* Top navigation bar */}
      <header className="top-bar" aria-label="Hospital Management System">
        <div className="top-left">
          <span className="logo-mark" aria-hidden="true">
            ●
          </span>
          <span className="logo-text">HMS</span>
        </div>

        <div className="top-right" aria-label="Current user">
          <div className="user-avatar" aria-hidden="true">
            HH
          </div>
          <div className="user-meta">
            <span className="user-name">hamza habiballah</span>
            <span className="user-role">Admin</span>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className="main">
        {/* Page header */}
        <section className="page-header">
          <div>
            <h1>List Patients</h1>
            <p>Latest updates from the last 7 days. Check the list below.</p>
          </div>

          <div className="page-actions">
            <label className="search-wrapper">
              <span className="visually-hidden">Search patients by name</span>
              <input
                type="search"
                placeholder="Search patients…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </label>

            <button
              type="button"
              className="primary-btn"
              onClick={() => setIsFormOpen(true)}
            >
              Add Patient
            </button>
          </div>
        </section>

        {/* Table area */}
        <section
          className="grid-card"
          aria-label="Patients list"
          aria-live="polite"
        >
          <div className="table-scroll">
            <table className="patients-table">
              <thead>
                <tr>
                  <th scope="col">No</th>
                  <th scope="col">Name</th>
                  <th scope="col">Gender</th>
                  <th scope="col">Date of Birth</th>
                  <th scope="col">Address</th>
                  <th scope="col">Phone Number</th>
                  <th scope="col">Blood Type</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-state">
                      No patients match this search. Try a different name or add
                      a new patient.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((patient, index) => (
                    <tr key={patient.id}>
                      <td>{index + 1}</td>
                      <td>{patient.name}</td>
                      <td>{patient.gender}</td>
                      <td>{formatDate(patient.dob)}</td>
                      <td>{patient.address}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.bloodType}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Add Patient Modal */}
      {isFormOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-patient-title"
        >
          <div className="modal">
            <div className="modal-header">
              <h2 id="add-patient-title">Add Patient</h2>
              <button
                className="icon-btn"
                type="button"
                aria-label="Close form"
                onClick={handleCancel}
              >
                ✕
              </button>
            </div>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-field full-width">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="gender">Gender</label>
                <select
                  id="gender"
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="dob">Date of Birth</label>
                <input
                  id="dob"
                  name="dob"
                  type="date"
                  required
                  value={formData.dob}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field full-width">
                <label htmlFor="address">Address</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="bloodType">Blood Type</label>
                <input
                  id="bloodType"
                  name="bloodType"
                  type="text"
                  placeholder="e.g., O+, A-"
                  value={formData.bloodType}
                  onChange={handleChange}
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  Save Patient
                </button>
              </div>
            </form>

            <p className="form-note">
              Note: In this MVP, patient data is stored only in memory (not in a
              real database yet).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
