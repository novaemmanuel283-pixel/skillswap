import { useState, useEffect } from 'react';
import { Users, Calendar, Star, Trash2, Shield } from 'lucide-react';
import API from '../api/axios';

function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState('users');
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [statsRes, usersRes, bookingsRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users'),
        API.get('/admin/bookings'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleDeleteUser = async (id) => {
    if (!confirm('Delete this user permanently? This cannot be undone.')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const statusConfig = {
    pending: 'bg-amber-light text-amber',
    confirmed: 'bg-teal-light text-teal',
    completed: 'bg-ink/5 text-ink',
    cancelled: 'bg-plum/10 text-plum',
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="flex items-center gap-2 mb-1 text-plum">
        <Shield size={16} />
        <span className="font-mono text-xs uppercase tracking-widest">
          Admin access
        </span>
      </div>
      <h1 className="font-display text-3xl font-semibold text-ink mb-8">
        Dashboard
      </h1>

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatBlock icon={<Users size={20} />} label="Total users" value={stats.userCount} color="teal" />
          <StatBlock icon={<Calendar size={20} />} label="Total bookings" value={stats.bookingCount} color="amber" />
          <StatBlock icon={<Star size={20} />} label="Total reviews" value={stats.reviewCount} color="plum" />
        </div>
      )}

      <div className="flex gap-1 mb-4 bg-white p-1 rounded-lg inline-flex border border-ink/5">
        <button
          onClick={() => setTab('users')}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
            tab === 'users' ? 'bg-ink text-paper' : 'text-ink/50 hover:text-ink'
          }`}
        >
          Users
        </button>
        <button
          onClick={() => setTab('bookings')}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
            tab === 'bookings' ? 'bg-ink text-paper' : 'text-ink/50 hover:text-ink'
          }`}
        >
          Bookings
        </button>
      </div>

      {loading ? (
        <p className="text-ink/40">Loading...</p>
      ) : tab === 'users' ? (
        <div className="bg-white rounded-xl shadow-sm border border-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-ink/50 font-mono text-xs uppercase tracking-wide">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Verified</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-ink/5 hover:bg-paper/50 transition-colors">
                  <td className="p-4 font-medium text-ink">{u.name}</td>
                  <td className="p-4 text-ink/60">{u.email}</td>
                  <td className="p-4">
                    <span className="font-mono text-xs bg-ink/5 px-2 py-0.5 rounded capitalize">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4">
                    {u.isVerified ? (
                      <span className="text-teal text-xs font-medium">Verified</span>
                    ) : (
                      <span className="text-ink/30 text-xs">Unverified</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="text-ink/30 hover:text-plum transition-colors"
                      title="Delete user"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-ink/50 font-mono text-xs uppercase tracking-wide">
              <tr>
                <th className="p-4">Skill</th>
                <th className="p-4">Mentor</th>
                <th className="p-4">Student</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="border-t border-ink/5 hover:bg-paper/50 transition-colors">
                  <td className="p-4">
                    <span className="font-mono text-xs bg-ink/5 px-2 py-0.5 rounded">
                      {b.skill}
                    </span>
                  </td>
                  <td className="p-4 text-ink/70">{b.mentor?.name}</td>
                  <td className="p-4 text-ink/70">{b.student?.name}</td>
                  <td className="p-4">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${statusConfig[b.status]}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatBlock({ icon, label, value, color }) {
  const colorMap = {
    teal: 'bg-teal-light text-teal',
    amber: 'bg-amber-light text-amber',
    plum: 'bg-plum/10 text-plum',
  };
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-ink/5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
        {icon}
      </div>
      <div>
        <p className="font-display text-2xl font-semibold text-ink">{value}</p>
        <p className="text-xs text-ink/50">{label}</p>
      </div>
    </div>
  );
}

export default Admin;