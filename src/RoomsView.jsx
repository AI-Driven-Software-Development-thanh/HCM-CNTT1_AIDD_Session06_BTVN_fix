import {useEffect, useState} from 'react';
import {DEFAULT_ROOMS_DATE, formatDateVN} from './utils.js';

export default function RoomsView({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_ROOMS_DATE);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    Promise.all([
      fetch('/api/rooms').then((r) => r.json()),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}&status=${encodeURIComponent('Đã đặt')}`).then((r) =>
        r.json(),
      ),
    ])
      .then(([roomsData, bookingsData]) => {
        if (cancelled) return;
        setRooms(roomsData);
        setBookings(bookingsData);
      })
      .catch(() => {
        if (!cancelled) setError('Không tải được dữ liệu phòng họp');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <label className="date-pill">
          <span>Ngày: {formatDateVN(selectedDate)}</span>
          <input
            type="date"
            aria-label="Chọn ngày xem lịch"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) setSelectedDate(event.target.value);
            }}
            onClick={(event) => event.currentTarget.showPicker?.()}
          />
        </label>
      </div>

      {error && <p className="form-message is-error">{error}</p>}

      {loading ? (
        <p className="empty-state">Đang tải danh sách phòng...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => {
            const roomBookings = bookings.filter((booking) => booking.roomId === room.id);
            return (
              <article key={room.id} className="card room-card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                <div className="slot-list">
                  {roomBookings.length > 0 ? (
                    roomBookings.map((booking) => (
                      <p key={booking.id} className="slot-item">
                        {booking.startTime}–{booking.endTime} đã đặt
                      </p>
                    ))
                  ) : (
                    <p className="slot-item is-available">Còn trống cả ngày</p>
                  )}
                </div>
                <div className="card-actions">
                  <button type="button" className="btn-primary" onClick={() => onBookRoom(room.id, selectedDate)}>
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
