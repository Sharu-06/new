import React, { useState, useEffect } from 'react';
import { fetchAllTickets } from '../utils/api';

export default function TicketList({ onViewDetails }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchAllTickets()
      .then(res => {
        setTickets(res);
        setApiError('');
      })
      .catch(() => setApiError('Failed to load tickets'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div data-testid="ticketlist-loading">Loading tickets...</div>;
  if (apiError) return <div data-testid="ticketlist-error">{apiError}</div>;
  if (!tickets.length) return <div data-testid="ticketlist-empty">No tickets found.</div>;

  return (
    <table data-testid="ticketlist-table">
      <thead>
        <tr>
          <th>ID</th><th>Title</th><th>Status</th><th>Priority</th><th>Category</th><th>Reported By</th><th>Details</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map(t => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.status}</td>
            <td>{t.priority}</td>
            <td>{t.category}</td>
            <td>{t.reportedBy}</td>
            <td>
              <button
                data-testid={`ticketlist-viewdetails-${t.id}`}
                onClick={() => onViewDetails && onViewDetails(t.id)}
              >
                View Details
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
