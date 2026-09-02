import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import UserCard from '../components/UserCard';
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
            <UserCard
            key={user._id}
            user={user}
            matchScore={matchScore}
            matchingSkills={matchingSkills}
          />
          ))}
        </div>
      )}
    </div>
  );
}

export default Matches;