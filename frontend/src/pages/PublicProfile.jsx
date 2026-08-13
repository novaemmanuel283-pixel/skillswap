import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';
import { Link } from 'react-router-dom';
function PublicProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
const [bookingData, setBookingData] = useState({ skill: '', startTime: '', endTime: '', notes: '' });
const [bookingMessage, setBookingMessage] = useState('');

const handleBookingSubmit = async (e) => {
  e.preventDefault();
  try {
    await API.post('/bookings', {
      mentorId: profile._id,
      ...bookingData,
    });
    setBookingMessage('Booking request sent!');
    setShowBookingForm(false);
  } catch (err) {
    setBookingMessage(err.response?.data?.message || 'Failed to create booking');
  }
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, reviewsRes] = await Promise.all([
          API.get(`/users/${id}`),
          API.get(`/reviews/${id}`),
        ]);
        setProfile(profileRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [id]);

  if (!profile) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          {profile.profilePicture && (
            <img
              src={profile.profilePicture}
              alt={profile.name}
              className="w-20 h-20 rounded-full object-cover border"
            />
          )}
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{profile.name}</h1>
            <p className="text-gray-500 capitalize">{profile.role}</p>
            {reviews && reviews.totalReviews > 0 && (
              <p className="text-yellow-600 text-sm">
                ⭐ {reviews.averageRating} ({reviews.totalReviews} reviews)
              </p>
            )}
          </div>
        </div>

        <p className="text-gray-700 mb-4">{profile.bio || 'No bio yet.'}</p>

        <div className="mb-3">
          <h3 className="font-semibold text-gray-800">Can teach:</h3>
          <div className="flex flex-wrap gap-2 mt-1">
            {profile.skillsToTeach?.map((skill) => (
              <span key={skill} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">Wants to learn:</h3>
          <div className="flex flex-wrap gap-2 mt-1">
            {profile.skillsToLearn?.map((skill) => (
              <span key={skill} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 border-t pt-4">
  {bookingMessage && (
    <p className="text-sm text-blue-600 mb-2">{bookingMessage}</p>
  )}
 {!showBookingForm ? (
    <>
      <button
        onClick={() => setShowBookingForm(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Book a Session
      </button>
      <Link
        to={`/chat?with=${profile._id}`}
        className="inline-block ml-2 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
      >
        Message
      </Link>
    </>
  
  ) : (
    <form onSubmit={handleBookingSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Skill (e.g. React)"
        value={bookingData.skill}
        onChange={(e) => setBookingData({ ...bookingData, skill: e.target.value })}
        required
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      <Link
  to={`/chat?with=${profile._id}`}
  className="inline-block ml-2 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
>
  Message
</Link>
      <div>
        <label className="text-sm text-gray-600">Start time</label>
        <input
          type="datetime-local"
          value={bookingData.startTime}
          onChange={(e) => setBookingData({ ...bookingData, startTime: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="text-sm text-gray-600">End time</label>
        <input
          type="datetime-local"
          value={bookingData.endTime}
          onChange={(e) => setBookingData({ ...bookingData, endTime: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>
      <textarea
        placeholder="Notes (optional)"
        value={bookingData.notes}
        onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Send Request
        </button>
        <button
          type="button"
          onClick={() => setShowBookingForm(false)}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  )}
  
</div>

        {reviews && reviews.reviews.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 mb-2">Reviews</h3>
            {reviews.reviews.map((r) => (
              <div key={r._id} className="border-t py-2">
                <p className="text-sm text-gray-600">
                  ⭐ {r.rating} — {r.reviewer.name}
                </p>
                <p className="text-sm text-gray-700">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PublicProfile;