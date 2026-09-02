import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });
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
      const res = await API.post('/auth/register', formData);
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Trade what you know"
      subtitle="Every skill here is worth something to someone. Bring yours."
    >
      <h2 className="font-display text-3xl font-semibold text-ink mb-1">
        Create an account
      </h2>
      <p className="text-ink/50 mb-6">Start your first exchange</p>

      {error && (
        <div className="bg-plum/10 text-plum p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-teal transition-colors"
        />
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

        <div className="grid grid-cols-2 gap-3">
          <label
            className={`flex flex-col items-center gap-1 border-2 rounded-lg py-3 cursor-pointer transition-colors ${
              formData.role === 'student'
                ? 'border-amber bg-amber-light'
                : 'border-ink/10'
            }`}
          >
            <input
              type="radio"
              name="role"
              value="student"
              checked={formData.role === 'student'}
              onChange={handleChange}
              className="hidden"
            />
            <span className="text-sm font-medium">I want to learn</span>
          </label>
          <label
            className={`flex flex-col items-center gap-1 border-2 rounded-lg py-3 cursor-pointer transition-colors ${
              formData.role === 'mentor'
                ? 'border-teal bg-teal-light'
                : 'border-ink/10'
            }`}
          >
            <input
              type="radio"
              name="role"
              value="mentor"
              checked={formData.role === 'mentor'}
              onChange={handleChange}
              className="hidden"
            />
            <span className="text-sm font-medium">I want to teach</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink text-paper py-3 rounded-lg hover:bg-teal transition-colors disabled:opacity-50 flex items-center justify-center gap-2 font-medium"
        >
          {loading ? 'Creating account...' : 'Sign up'}
          {!loading && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="text-center text-sm text-ink/50 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-teal hover:underline font-medium">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;