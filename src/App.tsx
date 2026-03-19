import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import PetDetails from './components/PetDetails';
import Profile from './components/Profile';
import ApplicationForm from './components/ApplicationForm';
import Match from './components/Match';
import Explore from './components/Explore';
import Messages from './components/Messages';
import FavoritePets from './components/FavoritePets';
import PrivacySettings from './components/PrivacySettings';
import HelpSupport from './components/HelpSupport';
import Applications from './components/Applications';
import AdoptedPets from './components/AdoptedPets';
import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminPets from './components/admin/AdminPets';
import AdminApplications from './components/admin/AdminApplications';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 前台路由 */}
        <Route path="/" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <Home />
          </div>
        } />
        <Route path="/pet/:id" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <PetDetails />
          </div>
        } />
        <Route path="/profile" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <Profile />
          </div>
        } />
        <Route path="/apply" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <ApplicationForm />
          </div>
        } />
        <Route path="/match" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <Match />
          </div>
        } />
        <Route path="/explore" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <Explore />
          </div>
        } />
        <Route path="/messages" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <Messages />
          </div>
        } />
        <Route path="/favorite-pets" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <FavoritePets />
          </div>
        } />
        <Route path="/privacy-settings" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <PrivacySettings />
          </div>
        } />
        <Route path="/help-support" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <HelpSupport />
          </div>
        } />
        <Route path="/applications" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <Applications />
          </div>
        } />
        <Route path="/adopted" element={
          <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-xl border-x border-primary/10 overflow-x-hidden">
            <AdoptedPets />
          </div>
        } />

        {/* 後台管理路由 */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="pets" element={<AdminPets />} />
          <Route path="applications" element={<AdminApplications />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
