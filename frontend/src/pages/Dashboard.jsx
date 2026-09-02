import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, MessageCircle, Star, ArrowRight, Sparkles } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import UserCard from '../components/UserCard';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Dashboard() {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [statsRef, statsVisible] = useScrollReveal();
  const [matchesRef, matchesVisible] = useScrollReveal();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [matchesRes, bookingsRes] = await Promise.all([
          API.get('/users/matches'),
          API.get('/bookings/my-bookings'),
        ]);
        setMatches(matchesRes.data.slice(0, 6));
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const upcomingCount = bookings.filter((b) => b.status === 'confirmed').length;
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden bg-ink">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/95 to-teal/40" />

        <div className="relative max-w-5xl mx-auto px-8 py-16">
          <div className="flex items-center gap-2 mb-4 text-amber">
            <Sparkles size={18} />
            <span className="font-mono text-xs uppercase tracking-widest">
              Welcome back
            </span>
          </div>
          <h1 className="font-display text-5xl font-semibold text-paper mb-3">
            {user?.name}
          </h1>
          <p className="text-paper/60 text-lg max-w-md">
            Every skill you learn, you can trade forward. Here's where your
            exchange stands today.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div
        ref={statsRef}
        className={`max-w-5xl mx-auto px-8 -mt-10 relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-700 ${
          statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <StatCard
          icon={<Calendar size={20} />}
          label="Upcoming sessions"
          value={upcomingCount}
          color="teal"
        />
        <StatCard
          icon={<Users size={20} />}
          label="Pending requests"
          value={pendingCount}
          color="amber"
        />
        <StatCard
          icon={<Star size={20} />}
          label="Suggested matches"
          value={matches.length}
          color="plum"
        />
      </div>

      {/* Sliding matches carousel */}
      <div
        ref={matchesRef}
        className={`max-w-5xl mx-auto px-8 mt-16 transition-all duration-700 delay-150 ${
          matchesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Trades for you
          </h2>
          <Link
            to="/matches"
            className="flex items-center gap-1 text-sm text-teal hover:gap-2 transition-all font-medium"
          >
            See all <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <p className="text-ink/40">Finding your matches...</p>
        ) : matches.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border border-ink/5">
            <p className="text-ink/50 mb-3">
              No matches yet — tell us what you want to learn.
            </p>
            <Link
              to="/profile"
              className="inline-block bg-ink text-paper px-5 py-2 rounded-lg text-sm hover:bg-teal transition-colors"
            >
              Update your profile
            </Link>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {matches.map(({ user: matchUser, matchScore, matchingSkills }) => (
              <div key={matchUser._id} className="min-w-[280px] snap-start">
                <UserCard
                  user={matchUser}
                  matchScore={matchScore}
                  matchingSkills={matchingSkills}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="max-w-5xl mx-auto px-8 mt-16 mb-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <QuickLink to="/browse" icon={<Users size={22} />} label="Browse everyone" />
        <QuickLink to="/bookings" icon={<Calendar size={22} />} label="My bookings" />
        <QuickLink to="/chat" icon={<MessageCircle size={22} />} label="Messages" />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  const colorMap = {
    teal: 'bg-teal-light text-teal',
    amber: 'bg-amber-light text-amber',
    plum: 'bg-plum/10 text-plum',
  };
  return (
    <div className="bg-white rounded-xl p-5 shadow-lg border border-ink/5 flex items-center gap-4">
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

function QuickLink({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="group bg-white rounded-xl p-5 border border-ink/5 flex items-center gap-3 hover:border-teal hover:shadow-md transition-all"
    >
      <div className="text-ink/40 group-hover:text-teal transition-colors">{icon}</div>
      <span className="font-medium text-ink">{label}</span>
      <ArrowRight
        size={16}
        className="ml-auto text-ink/20 group-hover:text-teal group-hover:translate-x-1 transition-all"
      />
    </Link>
  );
}

export default Dashboard;