import {useCallback, useEffect, useState} from 'react';
import {DEFAULT_USER, formatDateVN} from './utils.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = useCallback(() => {
    setLoading(true);
    setError('');
    fetch(`/api/bookings?owner=${encodeURIComponent(DEFAULT_USER)}`)
      .then((response) => response.json())
      .then(setBookings)
      .catch(() => setError('Không tải được danh sách lịch đặt'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleConfirmCancel = async () => {
    if (!confirmTarget) return;
    setCancelling(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${confirmTarget.id}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Hủy lịch thất bại');
      } else {
        setConfirmTarget(null);
        loadBookings();
      }
    } catch {
      setError('Không thể kết nối máy chủ');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {error && <p className="form-message is-error">{error}</p>}

      {loading ? (
        <p className="empty-state">Đang tải lịch của bạn...</p>
      ) : bookings.length === 0 ? (
        <p className="empty-state">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isBooked = booking.status === 'Đã đặt';
            return (
              <article key={booking.id} className="card booking-card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.roomName}</p>
                <p className="card-meta">
                  {formatDateVN(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
                <div className="badge-row">
                  <span className={`status-badge ${isBooked ? 'is-booked' : 'is-cancelled'}`}>{booking.status}</span>
                </div>
                {isBooked && (
                  <div className="card-actions">
                    <button type="button" className="btn-outline" onClick={() => setConfirmTarget(booking)}>
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-backdrop" role="presentation" onClick={() => !cancelling && setConfirmTarget(null)}>
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn hủy lịch <strong>{confirmTarget.title}</strong> ({confirmTarget.roomName},{' '}
              {formatDateVN(confirmTarget.date)} · {confirmTarget.startTime}–{confirmTarget.endTime})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmTarget(null)}
                disabled={cancelling}
              >
                Không
              </button>
              <button type="button" className="btn-primary" onClick={handleConfirmCancel} disabled={cancelling}>
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
