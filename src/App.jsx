import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getDatabase,
  ref,
  set,
  push,
  onValue,
  remove,
} from 'firebase/database';

// Component Imports
import Header from './components/Header.jsx';
import AuthPage from './components/AuthPage.jsx';
import JobGrid from './components/JobGrid.jsx';
import PostJobForm from './components/PostJobForm.jsx';
import LocationList from './components/LocationList.jsx';
import SuccessDetails from './components/SuccessDetails.jsx';

// Configuration Data Imports
import {
  firebaseConfig,
  translations,
  categoryMeta,
  initialJobCategories,
} from './config/appData.jsx';
import './App.css';

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function App() {
  const [lang, setLang] = useState('te');
  const [page, setPage] = useState('auth');
  const [authMode, setAuthMode] = useState('login');
  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ss_user') || 'null');
    } catch {
      return null;
    }
  });
  const [authError, setAuthError] = useState('');
  const [authForm, setAuthForm] = useState({ name: '', phone: '', dob: '' });
  const [ageError, setAgeError] = useState(false);

  const [allJobs, setAllJobs] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLoc, setSelectedLoc] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [newJob, setNewJob] = useState({
    catId: 'mason',
    area: '',
    wage: '',
    phone: '',
  });
  const [myPostIds, setMyPostIds] = useState(() =>
    JSON.parse(localStorage.getItem('my_posts') || '[]')
  );

  const t = translations[lang];

  // Restore session
  useEffect(() => {
    if (authUser) setPage('home');
    else setPage('auth');
  }, [authUser]);

  // Sync Database
  useEffect(() => {
    const jobsRef = ref(db, 'jobs');
    return onValue(jobsRef, (snapshot) => {
      setAllJobs(snapshot.val() || {});
    });
  }, []);

  // ── AUTH HELPERS ──
  const calcAge = (dob) => {
    if (!dob) return null;
    const today = new Date();
    const birth = new Date(dob);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  const handleDobChange = (val) => {
    setAuthForm((f) => ({ ...f, dob: val }));
    const age = calcAge(val);
    setAgeError(age !== null && age < 18);
  };

  const handleAuth = async () => {
    setAuthError('');
    const { name, phone, dob } = authForm;

    if (authMode === 'login') {
      if (!name.trim() || !phone.trim())
        return setAuthError('Please fill in all fields.');
      const usersRef = ref(db, 'users');
      onValue(
        usersRef,
        (snapshot) => {
          const users = snapshot.val() || {};
          const matched = Object.values(users).find(
            (u) =>
              u.phone === phone.trim() &&
              u.name.toLowerCase() === name.trim().toLowerCase()
          );
          if (matched) {
            const user = {
              name: matched.name,
              phone: matched.phone,
              dob: matched.dob || '',
              uid: matched.uid,
            };
            setAuthUser(user);
            localStorage.setItem('ss_user', JSON.stringify(user));
            setPage('home');
            setAuthForm({ name: '', phone: '', dob: '' });
          } else {
            setAuthError('No account found with this name and phone number.');
          }
        },
        { onlyOnce: true }
      );
      return;
    }

    // Signup
    if (!name.trim() || !phone.trim() || !dob)
      return setAuthError('Please fill in all fields.');
    const age = calcAge(dob);
    if (age < 18) return setAuthError(t.ageWarning);

    const usersRef = ref(db, 'users');
    onValue(
      usersRef,
      async (snapshot) => {
        const users = snapshot.val() || {};
        const exists = Object.values(users).find(
          (u) => u.phone === phone.trim()
        );
        if (exists)
          return setAuthError(
            'This phone number is already registered. Please login.'
          );

        const uid = Date.now().toString();
        await set(ref(db, `users/${uid}`), {
          uid,
          name: name.trim(),
          phone: phone.trim(),
          dob,
        });
        const user = { name: name.trim(), phone: phone.trim(), dob, uid };
        setAuthUser(user);
        localStorage.setItem('ss_user', JSON.stringify(user));
        setPage('home');
        setAuthForm({ name: '', phone: '', dob: '' });
        setAgeError(false);
      },
      { onlyOnce: true }
    );
  };

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem('ss_user');
    setPage('auth');
  };

  // ── APPLICATION ACTIONS ──
  const handleApply = (loc) => {
    const msg =
      `New Registration:\n` +
      `Name: ${authUser.name}\n` +
      `Phone: ${authUser.phone}\n` +
      `DOB: ${authUser.dob || 'N/A'}\n` +
      `Job: ${selectedCategory.title[lang]} at ${loc.area}`;
    window.open(`https://wa.me/${loc.phone}?text=${encodeURIComponent(msg)}`);
    setSelectedLoc(loc);
    setPage('details');
  };

  const getAutoLocation = () => {
    if (!navigator.geolocation) return alert('Location not supported.');
    setLocationLoading(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude, longitude } }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const place =
            data.address.village ||
            data.address.town ||
            data.address.suburb ||
            data.address.city ||
            'Unknown';
          setNewJob((j) => ({ ...j, area: place }));
        } catch {
          alert('Could not find address. Please type manually.');
        }
        setLocationLoading(false);
      },
      () => {
        alert('Location permission denied.');
        setLocationLoading(false);
      }
    );
  };

  const handlePostJob = () => {
    if (!newJob.area || !newJob.wage || !newJob.phone)
      return alert('Fill all details!');
    const jobsRef = ref(db, `jobs/${newJob.catId}`);
    const newJobRef = push(jobsRef);
    const jobId = newJobRef.key;
    const jobData = {
      id: jobId,
      area: newJob.area,
      wage: `₹${newJob.wage}`,
      phone: newJob.phone,
      dist: (Math.random() * 15).toFixed(1),
    };
    set(newJobRef, jobData).then(() => {
      const updated = [...myPostIds, jobId];
      setMyPostIds(updated);
      localStorage.setItem('my_posts', JSON.stringify(updated));
      setPage('home');
      setNewJob({ catId: 'mason', area: '', wage: '', phone: '' });
    });
  };

  const deleteJob = (catId, jobId) => {
    remove(ref(db, `jobs/${catId}/${jobId}`)).then(() => {
      const updated = myPostIds.filter((id) => id !== jobId);
      setMyPostIds(updated);
      localStorage.setItem('my_posts', JSON.stringify(updated));
    });
  };

  return (
    <div className="app-container">
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        authUser={authUser}
        setPage={setPage}
        handleLogout={handleLogout}
      />

      {page === 'auth' && (
        <AuthPage
          t={t}
          authMode={authMode}
          setAuthMode={setAuthMode}
          setAuthError={setAuthError}
          setAgeError={setAgeError}
          authForm={authForm}
          setAuthForm={setAuthForm}
          ageError={ageError}
          authError={authError}
          handleDobChange={handleDobChange}
          handleAuth={handleAuth}
        />
      )}

      {page === 'home' && (
        <JobGrid
          t={t}
          lang={lang}
          initialJobCategories={initialJobCategories}
          categoryMeta={categoryMeta}
          allJobs={allJobs}
          setSelectedCategory={setSelectedCategory}
          setPage={setPage}
        />
      )}

      {page === 'post-job' && (
        <PostJobForm
          t={t}
          lang={lang}
          setPage={setPage}
          newJob={newJob}
          setNewJob={setNewJob}
          initialJobCategories={initialJobCategories}
          categoryMeta={categoryMeta}
          getAutoLocation={getAutoLocation}
          locationLoading={locationLoading}
          handlePostJob={handlePostJob}
        />
      )}

      {page === 'locations' && selectedCategory && (
        <LocationList
          t={t}
          lang={lang}
          setPage={setPage}
          selectedCategory={selectedCategory}
          categoryMeta={categoryMeta}
          allJobs={allJobs}
          myPostIds={myPostIds}
          handleApply={handleApply}
          deleteJob={deleteJob}
        />
      )}

      {page === 'details' && (
        <SuccessDetails
          t={t}
          lang={lang}
          authUser={authUser}
          selectedCategory={selectedCategory}
          selectedLoc={selectedLoc}
          setPage={setPage}
        />
      )}
    </div>
  );
}
