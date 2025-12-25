import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Outlet } from 'react-router-dom';

const PublicLayout = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default PublicLayout;
