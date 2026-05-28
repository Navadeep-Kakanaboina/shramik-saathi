import React from 'react';

export default function LocationList({
  t,
  lang,
  setPage,
  selectedCategory,
  categoryMeta,
  allJobs,
  myPostIds,
  handleApply,
  deleteJob,
}) {
  const jobsInCategory = allJobs[selectedCategory.id];

  return (
    <div className="form-container">
      <button onClick={() => setPage('home')} className="back-btn">
        ← {t.back}
      </button>
      <h2 className="cat-title">
        <span>{categoryMeta[selectedCategory.id]?.icon}</span>
        {selectedCategory.title[lang]}
      </h2>

      {jobsInCategory ? (
        Object.values(jobsInCategory).map((loc) => (
          <div key={loc.id} className="loc-item">
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '1.05rem' }}>📍 {loc.area}</strong>
              <p className="dist-text">🗺 {loc.dist} km away</p>
              <span className="wage-text">{loc.wage} / day</span>
            </div>
            <div className="loc-actions">
              <button className="small-btn" onClick={() => handleApply(loc)}>
                {t.choose} →
              </button>
              {myPostIds.includes(loc.id) && (
                <button
                  className="del-btn"
                  onClick={() => deleteJob(selectedCategory.id, loc.id)}
                >
                  🗑 {t.delete}
                </button>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="no-jobs">
          <div className="no-jobs-icon">🔍</div>
          <p>No jobs posted yet in this category.</p>
        </div>
      )}
    </div>
  );
}
