import React from 'react';

export default function SuccessDetails({
  t,
  lang,
  authUser,
  selectedCategory,
  selectedLoc,
  setPage,
}) {
  return (
    <div className="form-container success-page">
      <div className="success-icon">✅</div>
      <h2 style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>
        Registration Sent!
      </h2>

      <div className="sent-details-card">
        <div className="sent-row">
          <span className="sent-label">👤 Name</span>
          <span className="sent-value">{authUser?.name}</span>
        </div>
        <div className="sent-row">
          <span className="sent-label">📞 Phone</span>
          <span className="sent-value">{authUser?.phone}</span>
        </div>
        {authUser?.dob && (
          <div className="sent-row">
            <span className="sent-label">🎂 DOB</span>
            <span className="sent-value">{authUser.dob}</span>
          </div>
        )}
        {selectedCategory && selectedLoc && (
          <div className="sent-row">
            <span className="sent-label">💼 Job</span>
            <span className="sent-value">
              {selectedCategory.title[lang]} — {selectedLoc.area}
            </span>
          </div>
        )}
      </div>

      <p
        style={{
          color: 'var(--text-secondary)',
          marginBottom: '28px',
          fontSize: '0.9rem',
        }}
      >
        Your details have been shared via WhatsApp. You can also call directly.
      </p>

      <a href={`tel:${selectedLoc?.phone}`} className="btn-call-link">
        📞 {t.call}
      </a>
      <button onClick={() => setPage('home')} className="back-home-btn">
        ← {t.back}
      </button>
    </div>
  );
}
