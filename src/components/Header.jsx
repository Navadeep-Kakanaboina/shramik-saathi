import React from 'react';

export default function Header({
  t,
  lang,
  setLang,
  authUser,
  setPage,
  handleLogout,
}) {
  const languages = [
    ['en', 'English'],
    ['te', 'తెలుగు'],
    ['hi', 'हिंदी'],
  ];

  return (
    <header className="header">
      <h1>{t.title}</h1>
      <p className="header-subtitle">{t.subtitle}</p>

      <div className="lang-bar">
        {languages.map(([code, label]) => (
          <button
            key={code}
            className={`lang-btn ${lang === code ? 'active' : ''}`}
            onClick={() => setLang(code)}
          >
            {label}
          </button>
        ))}
      </div>

      {authUser && (
        <div className="mode-switch">
          <button className="mode-btn" onClick={() => setPage('home')}>
            👷 {t.findWork}
          </button>
          <button
            className="mode-btn owner"
            onClick={() => setPage('post-job')}
          >
            🏠 {t.postWork}
          </button>
          <button className="mode-btn logout-btn" onClick={handleLogout}>
            🚪 {t.logout}
          </button>
        </div>
      )}

      {authUser && (
        <div className="user-pill">
          <span className="user-dot" />
          {authUser.name} · {authUser.phone}
        </div>
      )}
    </header>
  );
}
