import { useState, useEffect } from 'react';
import { Calendar, Clock, MessageSquare, Check, X, Star } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

function Bookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState(null);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [reviewedBookings, setReviewedBookings] = useState({});

  const fetchBookings = async () => {
    try {
      const res = await API.get('/bookings/my-bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}/status`, { status });
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update booking');
    }
  };

  const submitReview = async (booking) => {
    const otherPerson = booking.mentor._id === user._id ? booking.student : booking.mentor;
    try {
      await API.post('/reviews', {
        bookingId: booking._id,
        revieweeId: otherPerson._id,
        rating: reviewData.rating,
        comment: reviewData.comment,
      });
      setReviewedBookings({ ...reviewedBookings, [booking._id]: true });
      setReviewingId(null);
      setReviewData({ rating: 5, comment: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit review');
    }
  };

  const statusConfig = {
    pending: { dot: 'bg-amber', text: 'text-amber', bg: 'bg-amber-light', label: 'Pending' },
    confirmed: { dot: 'bg-teal', text: 'text-teal', bg: 'bg-teal-light', label: 'Confirmed' },
    completed: { dot: 'bg-ink', text: 'text-ink', bg: 'bg-ink/5', label: 'Completed' },
    cancelled: { dot: 'bg-plum', text: 'text-plum', bg: 'bg-plum/10', label: 'Cancelled' },
  };

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="font-display text-3xl font-semibold text-ink mb-1">My bookings</h1>
      <p className="text-ink/50 mb-8">Every session, past and upcoming</p>

      {loading ? (
        <p className="text-ink/40">Loading...</p>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center border border-ink/5">
          <Calendar size={28} className="mx-auto text-ink/20 mb-2" />
          <p className="text-ink/50">No bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => {
            const isMentor = booking.mentor._id === user._id;
            const otherPerson = isMentor ? booking.student : booking.mentor;
            const sc = statusConfig[booking.status];

            return (
              <div
                key={booking._id}
                className="bg-white p-5 rounded-xl shadow-sm border border-ink/5"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs bg-ink/5 text-ink/60 px-2 py-0.5 rounded">
                        {booking.skill}
                      </span>
                      <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                        {sc.label}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-ink">
                      with {otherPerson.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm text-ink/50 mt-1">
                      <Clock size={14} />
                      {new Date(booking.startTime).toLocaleString([], {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </div>
                    {booking.notes && (
                      <p className="text-sm text-ink/60 mt-2 italic">"{booking.notes}"</p>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-ink/5">
                  {booking.status === 'pending' && isMentor && (
                    <button
                      onClick={() => updateStatus(booking._id, 'confirmed')}
                      className="flex items-center gap-1.5 text-sm bg-teal text-paper px-3 py-1.5 rounded-lg hover:bg-teal/90 transition-colors"
                    >
                      <Check size={14} /> Confirm
                    </button>
                  )}
                  {(booking.status === 'pending' || booking.status === 'confirmed') && (
                    <button
                      onClick={() => updateStatus(booking._id, 'cancelled')}
                      className="flex items-center gap-1.5 text-sm bg-ink/5 text-ink/60 px-3 py-1.5 rounded-lg hover:bg-plum/10 hover:text-plum transition-colors"
                    >
                      <X size={14} /> Cancel
                    </button>
                  )}
                  {booking.status === 'confirmed' && (
                    <button
                      onClick={() => updateStatus(booking._id, 'completed')}
                      className="flex items-center gap-1.5 text-sm bg-ink text-paper px-3 py-1.5 rounded-lg hover:bg-teal transition-colors"
                    >
                      <Check size={14} /> Mark completed
                    </button>
                  )}
                  <a
                    href={`/chat?with=${otherPerson._id}`}
                    className="flex items-center gap-1.5 text-sm bg-ink/5 text-ink/60 px-3 py-1.5 rounded-lg hover:bg-ink/10 transition-colors ml-auto"
                  >
                    <MessageSquare size={14} /> Message
                  </a>
                  {booking.status === 'completed' && !reviewedBookings[booking._id] && (
                    <button
                      onClick={() =>
                        setReviewingId(reviewingId === booking._id ? null : booking._id)
                      }
                      className="flex items-center gap-1.5 text-sm bg-amber text-paper px-3 py-1.5 rounded-lg hover:bg-amber/90 transition-colors"
                    >
                      <Star size={14} /> Review
                    </button>
                  )}
                </div>

                {reviewingId === booking._id && (
                  <div className="mt-4 pt-4 border-t border-ink/5 space-y-3">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setReviewData({ ...reviewData, rating: n })}
                        >
                          <Star
                            size={22}
                            className={
                              n <= reviewData.rating
                                ? 'fill-amber text-amber'
                                : 'text-ink/15'
                            }
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      placeholder="How was the session?"
                      value={reviewData.comment}
                      onChange={(e) =>
                        setReviewData({ ...reviewData, comment: e.target.value })
                      }
                      className="w-full border-2 border-ink/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber transition-colors"
                    />
                    <button
                      onClick={() => submitReview(booking)}
                      className="text-sm bg-ink text-paper px-4 py-2 rounded-lg hover:bg-teal transition-colors"
                    >
                      Submit review
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Bookings;