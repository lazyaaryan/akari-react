import React, { useState } from 'react';
import Header from './components/Header';
import Generator from './components/Generator';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ToastContainer from './components/ToastContainer';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useGallery } from './hooks/useGallery';

export default function App() {
  const { theme, toggle } = useTheme();
  const { toasts, showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const gallery = useGallery();

  return (
    <>
      <Header theme={theme} toggle={toggle} />

      <main>
        <Generator onSave={gallery.addImage} showToast={showToast} setLoading={setLoading} />
        <Gallery {...gallery} showToast={showToast} />
      </main>

      <Footer />
      <Loader active={loading} />
      <ToastContainer toasts={toasts} />
    </>
  );
}
