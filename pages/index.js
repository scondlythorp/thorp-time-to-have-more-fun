import React, { useState, useEffect } from 'react';
import { EventBus, defaultPlace, auth, isFirebaseConfigured, logout } from '../utils';
import { Head, Nav, AuthForm, PlaceForm, PlacePicker, WantToGo, BeenThere } from '../components';

const Home = () => {
  const [isModalShown, setIsModalShown] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [authModalShown, setAuthModalShown] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [placeToEdit, setPlaceToEdit] = useState(defaultPlace);

  useEffect(() => {
    if (!auth) {
      return;
    }
    const unsubscribe = auth.onAuthStateChanged(user => setAuthed(!!user));
    return () => unsubscribe();
  }, []);

  const openModal = (place = defaultPlace) => {
    document.body.classList.add('freeze');
    setPlaceToEdit(place);
    setIsModalShown(true);
  };

  const closeModal = () => {
    document.body.classList.remove('freeze');
    setIsModalShown(false);
  };

  EventBus.on('addPlace', () => {
    if (authed) {
      setIsEditing(false);
      openModal();
    } else {
      setAuthModalShown(true);
    }
  });

  EventBus.on('editPlace', place => {
    setIsEditing(true);
    openModal(place);
  });

  EventBus.on('login', () => {
    closeModal();
    setAuthModalShown(true);
  });

  EventBus.on('closePlaceModal', () => closeModal());
  EventBus.on('closeAuthModal', () => setAuthModalShown(false));
  EventBus.on('logout', async () => await logout());

  return (
    <div>
      <Head
        title="Thorp — Time to Have More Fun"
        description="A travel destination picker and bucket list app built with Next.js, Firebase, and Tailwind CSS."
      />

      <Nav authed={authed} />

      <div className="container mx-auto px-4 pt-20">
        {!isFirebaseConfigured && (
          <div className="mt-4 p-4 rounded-lg bg-yellow-100 border border-yellow-300 text-yellow-900 text-sm">
            Firebase credentials are not configured yet. Copy <code>.env.example</code> to{' '}
            <code>.env</code> and supply your Firebase project values to enable saving, login, and
            live Firestore updates.
          </div>
        )}

        {authModalShown && <AuthForm />}

        {isModalShown && (
          <PlaceForm isEditing={isEditing} placeToEdit={placeToEdit} authed={authed} />
        )}

        <PlacePicker />

        <WantToGo />

        <BeenThere />
      </div>
    </div>
  );
};

export default Home;
