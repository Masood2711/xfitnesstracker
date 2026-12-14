import { useState, useEffect } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    intake: '',
    burned: '',
    description: ''
  });
  const [editId, setEditId] = useState(null);
  const [records, setRecords] = useState(() => {
    const savedRecords = localStorage.getItem('healthAndFitness');

    const totalIntake = records.reduce(
      (sum, record) => sum + record.intake,
      0
    );
    
    const totalBurned = records.reduce(
      (sum, record) => sum + record.burned,
      0
    );
    const pieData = records.length > 0
    ? [
        {
          name: 'Calories Intake',
          value: totalIntake
        },
        {
          name: 'Calories Burned',
          value: totalBurned
        }
      ]
    : [
        {
          name: 'No data yet',
          value: 1
        }
      ];

      // Weekly date calculation
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const startDate = new Date(today);

    startDate.setDate(today.getDate() - 6);

    const weeklyRecords = records.filter((record) => {
      const recordDate = new Date(record.date + 'T00:00:00');
    
      return recordDate >= startDate && recordDate <= today;
    });

    const weeklyData = weeklyRecords.map((record) => ({
      date: record.date,
      intake: record.intake,
      burned: record.burned
    }));
  
    return savedRecords ? JSON.parse(savedRecords) : [];
  });
  useEffect(() => {
    localStorage.setItem(
      'healthAndFitness',
      JSON.stringify(records)
    );
  }, [records]);
  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (editId !== null) {
      const updatedRecords = records.map((record) =>
        record.id === editId
          ? {
              ...record,
              date: formData.date,
              intake: Number(formData.intake),
              burned: Number(formData.burned),
              description: formData.description
            }
          : record
      );
  
      setRecords(updatedRecords);
    } else {
      const newRecord = {
        id: Date.now(),
        date: formData.date,
        intake: Number(formData.intake),
        burned: Number(formData.burned),
        description: formData.description
      };
  
      setRecords([...records, newRecord]);
    }
  
    setFormData({
      date: '',
      intake: '',
      burned: '',
      description: ''
    });
  
    setEditId(null);
    setIsModalOpen(false);
  };
  const handleDelete = (id) => {
    const updatedRecords = records.filter(
      (record) => record.id !== id
    );
  
    setRecords(updatedRecords);
  };
  const handleEdit = (record) => {
    setFormData({
      date: record.date,
      intake: record.intake,
      burned: record.burned,
      description: record.description
    });
  
    setEditId(record.id);
  
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setFormData({
      date: '',
      intake: '',
      burned: '',
      description: ''
    });
  
    setEditId(null);
    setIsModalOpen(false);
  };
  return (
    <div className="app-container">
      <header className="header">
        <h1>Health And Fitness Tracker</h1>

        <button className="add-button" onClick={() => setIsModalOpen(true)}>
          + Add data
        </button>
      </header>
  
      <h2>Recent Health Statistics</h2>

      <section>
      <h2>Overall Data</h2>

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
            >
              {pieData.map((entry, index) => (
                <Cell
                key={index}
                fill={
                  records.length === 0
                    ? '#D1D5DB'
                    : index === 0
                      ? '#8B5CF6'
                      : '#F59E0B'
                }
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>

      <section>
        <h2>Overall Data</h2>

        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={index === 0 ? '#8B5CF6' : '#F59E0B'}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>


      <div className="records-list">

          {records.length === 0 ? (
            <p>No health records added yet.</p>
          ) : (
            records.map((record) => (
              <div className="record-card" key={record.id}>
                <h3>{record.date}</h3>
                <p>Calories Intake: {record.intake}</p>
                <p>Calories Burned: {record.burned}</p>
                <p>Description: {record.description}</p>
                <button className="edit-button" onClick={() => handleEdit(record)}>
                  Edit
                </button>
                <button className="delete-button" onClick={() => handleDelete(record.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
          {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal">
            <h2>
              {editId !== null
                ? "Let's see what you want to change!"
                : "Update Today's Data"}
            </h2>

            <form onSubmit={handleSubmit}>
              <label>Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date: e.target.value
                  })
                }
              />

              <label>Calories Intake</label>
              <input
                type="number"
                required
                placeholder="Enter Today's Calorie Intake"
                value={formData.intake}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    intake: e.target.value
                  })
                }
              />

              <label>Calories Burned</label>
              <input
                type="number"
                required
                placeholder="Enter Today's Calorie Burned"
                value={formData.burned}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    burned: e.target.value
                  })
                }
              />

              <label>Short Description</label>
              <input
                type="text"
                required
                placeholder="Enter a short description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                }
              />

              <button className="submit-button"type="submit">Submit</button>

              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </form>
          </div>
          </div>
        )}

      </div>
    {weeklyData.length > 0 && (
      <section>
        <h2>Weekly Health Trends</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="intake"
                fill="#8B5CF6"
                name="Calories Intake"
              />

              <Bar
                dataKey="burned"
                fill="#F59E0B"
                name="Calories Burned"
              />
            </BarChart>

          </ResponsiveContainer>
        </div>

      </section>
    )}
    </div>
  );
}

export default App
