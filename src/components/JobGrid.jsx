import React from 'react';

export default function JobGrid({
  t,
  lang,
  initialJobCategories,
  categoryMeta,
  allJobs,
  setSelectedCategory,
  setPage,
}) {
  return (
    <>
      <p className="section-title">{t.browseJobs}</p>
      <div className="job-grid">
        {initialJobCategories.map((cat) => {
          const meta = categoryMeta[cat.id] || { icon: '💼', color: '#ff6b35' };
          const count = allJobs[cat.id]
            ? Object.keys(allJobs[cat.id]).length
            : 0;
          return (
            <div
              key={cat.id}
              className="job-card"
              onClick={() => {
                setSelectedCategory(cat);
                setPage('locations');
              }}
            >
              <div className="job-img-wrap">
                <img src={cat.img} alt={cat.title.en} className="job-img" />
                <div className="job-img-overlay" />
                <div
                  className="job-icon-badge"
                  style={{ background: meta.color }}
                >
                  {meta.icon}
                </div>
              </div>
              <div className="job-info">
                <h3>{cat.title[lang]}</h3>
                <span className="count-tag">
                  <span className="count-dot" />
                  {count} {t.selectLoc}
                </span>
                <div className="card-arrow">→</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
