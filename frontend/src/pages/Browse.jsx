import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import UserCard from '../components/UserCard';
function Browse() {
  const [users, setUsers] = useState([]);
  const [skillFilter, setSkillFilter] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchUsers = async (skill = '') => {
    setLoading(true);
    try {
      const res = await API.get('/users/search', {
        params: skill ? { skill } : {},
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers(skillFilter);
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
  <h1 className="font-display text-4xl font-semibold text-ink mb-1">Browse the Exchange</h1>
  <p className="text-ink/50 mb-8">Find someone trading the skill you want</p>

  <form onSubmit={handleSearch} className="flex gap-2 mb-8">
    <input
      type="text"
      placeholder="Search by skill — e.g. React, Python, Design"
      value={skillFilter}
      onChange={(e) => setSkillFilter(e.target.value)}
      className="flex-1 border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-teal transition-colors bg-white"
    />
    <button
      type="submit"
      className="bg-ink text-paper font-medium px-6 py-3 rounded-lg hover:bg-teal transition-colors"
    >
      Search
    </button>
  </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {users.map((user) => (
            <UserCard key={user._id} user={user} />
          ))}
          {users.length === 0 && (
            <p className="text-gray-500 col-span-2">No users found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Browse;