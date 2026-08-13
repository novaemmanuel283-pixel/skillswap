import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await API.get('/users/matches');
        setMatches(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Suggested Matches</h1>
      <p className="text-gray-500 mb-6">
        Based on the skills you want to learn
      </p>

      {loading ? (
        <p className="text-gray-500">Finding your matches...</p>
      ) : matches.length === 0 ? (
        <p className="text-gray-500">
          No matches yet — add skills you want to learn on your{' '}
          <Link to="/profile" className="text-blue-600 hover:underline">
            profile
          </Link>{' '}
          to get suggestions.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matches.map(({ user, matchScore, matchingSkills }) => (
            <Link
              key={user._id}
              to={`/users/${user._id}`}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition block"
            >
              <div className="flex justify-between items-start">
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
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                  {matchScore} match{matchScore !== 1 ? 'es' : ''}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {matchingSkills.map((skill) => (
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
        </div>
      )}
    </div>
  );
}

export default Matches;