import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Users, Calendar, MessageCircle, User, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLink = (to, icon, label) => {
    const active = location.pathname === to;
    return (
      <Link
        to={to}
        className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
          active
            ? 'bg-teal-light text-teal'
            : 'text-paper/70 hover:text-paper hover:bg-white/5'
        }`}
      >
        {icon}
        <span className="hidden md:inline">{label}</span>
      </Link>
    );
  };

  return (
    <nav className="bg-ink px-6 py-3 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <Link to={user ? '/dashboard' : '/'} className="font-display text-xl font-semibold text-paper flex items-center gap-1.5">
        <span className="text-teal">Skill</span>
        <span className="text-amber">Swap</span>
      </Link>

      <div className="flex items-center gap-1">
        {user ? (
          <>
            {navLink('/dashboard', <Users size={16} />, 'Dashboard')}
            {navLink('/browse', <Users size={16} />, 'Browse')}
            {navLink('/matches', <Users size={16} />, 'Matches')}
            {navLink('/bookings', <Calendar size={16} />, 'Bookings')}
            {navLink('/chat', <MessageCircle size={16} />, 'Chat')}
            {navLink('/profile', <User size={16} />, 'Profile')}
            {user.role === 'admin' && navLink('/admin', <Shield size={16} />, 'Admin')}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 ml-2 rounded-lg text-paper/70 hover:text-plum hover:bg-white/5 transition-colors"
            >
              <LogOut size={16} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-sm font-medium text-paper/70 hover:text-paper px-3 py-1.5 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="text-sm font-medium bg-teal text-paper px-4 py-1.5 rounded-lg hover:bg-teal/90 transition-colors"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;