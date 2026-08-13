import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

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
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Browse Mentors</h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by skill (e.g. React)"
          value={skillFilter}
          onChange={(e) => setSkillFilter(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map((user) => (
            <Link
              key={user._id}
              to={`/users/${user._id}`}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition block"
            >
              <div className="flex items-center gap-3">
                {user.profilePicture && (
                  <img
                    src={user.profilePicture}
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {user.skillsToTeach?.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Link>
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