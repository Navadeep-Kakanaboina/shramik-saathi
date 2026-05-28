import React from 'react';

export default function PostJobForm({
  t,
  lang,
  setPage,
  newJob,
  setNewJob,
  initialJobCategories,
  categoryMeta,
  getAutoLocation,
  locationLoading,
  handlePostJob,
}) {
  return (
    <div className="form-container">
      <button onClick={() => setPage('home')} className="back-btn">
        ← {t.back}
      </button>
      <h2 className="cat-title">🏠 {t.postWork}</h2>

      <label className="label-text">{t.selectCat}</label>
      <select
        className="input-field"
        value={newJob.catId}
        onChange={(e) => setNewJob({ ...newJob, catId: e.target.value })}
      >
        {initialJobCategories.map((c) => (
          <option key={c.id} value={c.id}>
            {categoryMeta[c.id]?.icon} {c.title[lang]}
          </option>
        ))}
      </select>

      <label className="label-text">{t.jobLoc}</label>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder={t.jobLoc}
          className="input-field"
          value={newJob.area}
          onChange={(e) => setNewJob({ ...newJob, area: e.target.value })}
          style={{ flex: 1, margin: 0 }}
        />
        <button
          onClick={getAutoLocation}
          disabled={locationLoading}
          className="loc-detect-btn"
          title="Auto-detect location"
        >
          {locationLoading ? '⏳' : '📍'}
        </button>
      </div>

      <label className="label-text">{t.jobWage}</label>
      <input
        type="number"
        placeholder={t.jobWage}
        className="input-field"
        value={newJob.wage}
        onChange={(e) => setNewJob({ ...newJob, wage: e.target.value })}
      />

      <label className="label-text">{t.phone}</label>
      <input
        type="tel"
        placeholder={t.phone}
        className="input-field"
        value={newJob.phone}
        onChange={(e) => setNewJob({ ...newJob, phone: e.target.value })}
      />

      <button className="btn-primary" onClick={handlePostJob}>
        🚀 {t.postNow}
      </button>
      <button className="cancel-btn" onClick={() => setPage('home')}>
        ✕ {t.cancel}
      </button>
    </div>
  );
}
