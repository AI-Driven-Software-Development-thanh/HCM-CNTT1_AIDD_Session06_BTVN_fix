import {useEffect, useState} from 'react';
import {DEFAULT_USER} from './utils.js';

export default function BookingForm({initialRoomId = '1', initialDate = '2026-12-16'}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: String(initialRoomId),
    owner: DEFAULT_USER,
    title: '',
    date: initialDate,
    startTime: '09:00',
    endTime: '10:00',
  });
  const [status, setStatus] = useState({type: '', text: ''});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => setStatus({type: 'error', text: 'Không tải được danh sách phòng'}));
  }, []);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      roomId: String(initialRoomId || '1'),
      date: initialDate || prev.date,
    }));
  }, [initialRoomId, initialDate]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setStatus({type: '', text: ''});
    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok) {
        setStatus({type: 'success', text: 'Đã đặt phòng'});
        setForm((prev) => ({...prev, title: ''}));
      } else {
        setStatus({type: 'error', text: result.error || 'Đặt phòng thất bại'});
      }
    } catch {
      setStatus({type: 'error', text: 'Không thể kết nối máy chủ'});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Đặt phòng</h1>
      <div className="card form-card">
        <form onSubmit={submit} className="booking-form">
          <label className="form-field">
            <span>Phòng</span>
            <select {...field('roomId')}>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} (Sức chứa: {room.capacity} người)
                </option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span>Nội dung</span>
            <input type="text" placeholder="Ví dụ: Họp nhóm tuần" {...field('title')} required />
          </label>
          <label className="form-field">
            <span>Ngày</span>
            <input type="date" {...field('date')} required />
          </label>
          <div className="form-row">
            <label className="form-field">
              <span>Từ</span>
              <input type="time" {...field('startTime')} required />
            </label>
            <label className="form-field">
              <span>Đến</span>
              <input type="time" {...field('endTime')} required />
            </label>
          </div>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Đang đặt...' : 'Đặt phòng'}
          </button>
          {status.text && (
            <p className={`form-message ${status.type === 'error' ? 'is-error' : 'is-success'}`}>{status.text}</p>
          )}
        </form>
      </div>
    </section>
  );
}
