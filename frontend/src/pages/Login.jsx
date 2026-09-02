import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/auth/login', formData);
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back to the exchange"
      subtitle="Pick up right where your last trade left off."
    >
      <h2 className="font-display text-3xl font-semibold text-ink mb-1">Log in</h2>
      <p className="text-ink/50 mb-6">Good to see you again</p>

      {error && (
        <div className="bg-plum/10 text-plum p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-teal transition-colors"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-teal transition-colors"
        />

        <div className="text-right">
          <Link to="/forgot-password" className="text-sm text-teal hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink text-paper py-3 rounded-lg hover:bg-teal transition-colors disabled:opacity-50 flex items-center justify-center gap-2 font-medium"
        >
          {loading ? 'Logging in...' : 'Log in'}
          {!loading && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="text-center text-sm text-ink/50 mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-teal hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;