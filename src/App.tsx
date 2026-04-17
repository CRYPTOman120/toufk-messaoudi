/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import LevelPage from './pages/LevelPage';
import GradePage from './pages/GradePage';
import ResourceDetail from './pages/ResourceDetail';
import AdminDashboard from './pages/admin/Dashboard';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/level/:level" element={<LevelPage />} />
          <Route path="/grade/:grade" element={<GradePage />} />
          <Route path="/resource/:id" element={<ResourceDetail />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

