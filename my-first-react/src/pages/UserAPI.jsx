import { useState, useEffect } from 'react';

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Gagal mengambil data');
        }

        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Terjadi kesalahan saat mengambil data.');
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="section">Memuat data...</p>;
  if (error) return <p className="section">{error}</p>;

  return (
    <section className="section">
      <div className="section-heading">
        <p className="category">API DATA</p>
        <h1>Daftar Pengguna</h1>
      </div>

      <div className="user-grid">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default UserAPI;