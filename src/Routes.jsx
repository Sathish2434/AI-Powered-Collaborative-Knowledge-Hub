import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SearchResults from './pages/search-results';
import LoginPage from './pages/login';
import AddEditDocument from './pages/add-edit-document';
import Dashboard from './pages/dashboard';
import TeamQAndA from './pages/team-q-and-a';
import Register from './pages/register';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AddEditDocument />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/add-edit-document" element={<AddEditDocument />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/team-q-and-a" element={<TeamQAndA />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
