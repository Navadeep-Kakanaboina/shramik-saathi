import React from 'react';

export default function AuthPage({
  t,
  authMode,
  setAuthMode,
  setAuthError,
  setAgeError,
  authForm,
  setAuthForm,
  ageError,
  authError,
  handleDobChange,
  handleAuth,
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAuth();
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setAuthMode('login');
              setAuthError('');
              setAgeError(false);
            }}
          >
            {t.login}
          </button>
          <button
            className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
            onClick={() => {
              setAuthMode('signup');
              setAuthError('');
              setAgeError(false);
            }}
          >
            {t.signup}
          </button>
        </div>

        <div className="auth-body">
          <div className="auth-icon-wrap">
            {authMode === 'login' ? '🔓' : '✨'}
          </div>
          <h2 className="auth-title">
            {authMode === 'login' ? t.loginTitle : t.signupTitle}
          </h2>
          <p className="auth-sub">
            {authMode === 'login' ? t.loginSubtitle : t.signupSubtitle}
          </p>

          <label className="label-text">{t.signupName}</label>
          <input
            type="text"
            placeholder={t.signupName}
            className="input-field"
            value={authForm.name}
            onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
            onKeyDown={handleKeyDown}
          />

          <label className="label-text">{t.signupPhone}</label>
          <input
            type="tel"
            placeholder={t.signupPhone}
            className="input-field"
            value={authForm.phone}
            onChange={(e) =>
              setAuthForm({ ...authForm, phone: e.target.value })
            }
            onKeyDown={handleKeyDown}
          />

          {authMode === 'signup' && (
            <>
              <label className="label-text">{t.signupDob}</label>
              <input
                type="date"
                className={`input-field dob-field${
                  ageError ? ' input-error' : ''
                }`}
                value={authForm.dob}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => handleDobChange(e.target.value)}
              />
              {ageError && (
                <div className="auth-age-warning">{t.ageWarning}</div>
              )}
            </>
          )}

          {authError && <div className="auth-error">⚠️ {authError}</div>}

          <button className="btn-primary auth-submit-btn" onClick={handleAuth}>
            {authMode === 'login' ? `🔑 ${t.login}` : `🚀 ${t.signup}`}
          </button>

          <p className="auth-switch-text">
            {authMode === 'login' ? t.noAccount : t.haveAccount}{' '}
            <button
              className="auth-switch-link"
              onClick={() => {
                setAuthMode(authMode === 'login' ? 'signup' : 'login');
                setAuthError('');
                setAgeError(false);
              }}
            >
              {authMode === 'login' ? t.signup : t.login}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
