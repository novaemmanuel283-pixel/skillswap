import { useState, useEffect } from 'react';
import { Camera, Save, Sparkles } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    skillsToTeach: '',
    skillsToLearn: '',
  });
  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/users/me');
        setFormData({
          name: res.data.name || '',
          bio: res.data.bio || '',
          skillsToTeach: (res.data.skillsToTeach || []).join(', '),
          skillsToLearn: (res.data.skillsToLearn || []).join(', '),
        });
        setPreview(res.data.profilePicture || '');
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfilePicture(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('bio', formData.bio);
      data.append('skillsToTeach', formData.skillsToTeach);
      data.append('skillsToLearn', formData.skillsToLearn);
      if (profilePicture) data.append('profilePicture', profilePicture);

      const res = await API.put('/users/me', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      login({ ...user, ...res.data, token: user.token });
      setMessage('Profile updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const previewTeach = formData.skillsToTeach
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const previewLearn = formData.skillsToLearn
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="flex items-center gap-2 mb-1 text-teal">
        <Sparkles size={16} />
        <span className="font-mono text-xs uppercase tracking-widest">
          Your ticket
        </span>
      </div>
      <h1 className="font-display text-3xl font-semibold text-ink mb-8">
        Edit profile
      </h1>

      {message && (
        <div className="bg-teal-light text-teal p-3 rounded-lg mb-4 text-sm">
          {message}
        </div>
      )}
      {error && (
        <div className="bg-plum/10 text-plum p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-ink/5 overflow-hidden"
      >
        {/* Picture + name header */}
        <div className="bg-ink p-6 flex items-center gap-5">
          <div className="relative group">
            {preview ? (
              <img
                src={preview}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-2 border-paper"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-teal flex items-center justify-center text-paper font-display text-2xl">
                {formData.name?.[0] || '?'}
              </div>
            )}
            <label className="absolute inset-0 flex items-center justify-center bg-ink/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <Camera size={18} className="text-paper" />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>
          <div className="flex-1">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="font-display text-xl font-semibold bg-transparent text-paper placeholder-paper/40 focus:outline-none border-b border-paper/20 focus:border-teal transition-colors w-full pb-1"
            />
            <p className="text-paper/40 text-xs font-mono uppercase tracking-wide mt-1">
              {user?.role}
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1.5">
              Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="3"
              placeholder="A line about who you are and what you're into"
              className="w-full border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-teal transition-colors resize-none"
            />
          </div>

          {/* Perforated divider */}
          <div className="relative py-1">
            <div className="border-t-2 border-dashed border-ink/10" />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-teal mb-1.5">
              <span className="w-2 h-2 rounded-full bg-teal" />
              Skills you teach
            </label>
            <input
              type="text"
              name="skillsToTeach"
              value={formData.skillsToTeach}
              onChange={handleChange}
              placeholder="Python, SQL, Power BI"
              className="w-full border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-teal transition-colors"
            />
            {previewTeach.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {previewTeach.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs bg-teal-light text-teal px-2 py-0.5 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-amber mb-1.5">
              <span className="w-2 h-2 rounded-full bg-amber" />
              Skills you want to learn
            </label>
            <input
              type="text"
              name="skillsToLearn"
              value={formData.skillsToLearn}
              onChange={handleChange}
              placeholder="React, Node.js"
              className="w-full border-2 border-ink/10 rounded-lg px-4 py-3 focus:outline-none focus:border-amber transition-colors"
            />
            {previewLearn.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {previewLearn.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs bg-amber-light text-amber px-2 py-0.5 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-ink text-paper px-6 py-3 rounded-lg hover:bg-teal transition-colors disabled:opacity-50 font-medium w-full"
          >
            <Save size={16} />
            {loading ? 'Saving...' : 'Save profile'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;