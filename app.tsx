'use client';

import '@/index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '@/app/pages/HomePage';
import CampaignsPage from '@/app/pages/CampaignsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/campaigns" element={<CampaignsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
