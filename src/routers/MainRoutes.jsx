  import React from 'react';
  import { BrowserRouter, Routes, Route } from 'react-router-dom';
  import NoPage from '../pages/NoPage.jsx';
  import Layout from '../pages/Layout.jsx';
  import AuthPage from '../pages/Auth.jsx';
  import { AuthProvider } from '../shared/AuthProvider.jsx';
  import DashboardPage from '../pages/Dashboard.jsx';
  import CreateConsultantType from '../pages/CreateConsultantType.jsx';
  import UserList from '../pages/UserList.jsx';
  import { ConsultantTypeProvider } from '../shared/ConsultantTypeProvider.jsx';
  import { UserListProvider } from '../shared/UserListProvider.jsx';
  import UserDetails from '../pages/UserDetails.jsx';
  import SettingsAll from "../pages/Settings.jsx";
  import OfficerAbsense from '../pages/OfficerAbsense.jsx';


  function MainRoutes() {
    return (
      <BrowserRouter>
        <AuthProvider>
        
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route 
              path="/" 
              element={<Layout />}>[]
                    <Route index element={<DashboardPage />} />
                    <Route path="user-consultant" element={ <ConsultantTypeProvider><CreateConsultantType /></ConsultantTypeProvider>} />
                    <Route path="user-list" element={<UserListProvider><ConsultantTypeProvider><UserList /></ConsultantTypeProvider></UserListProvider>} />  
                    <Route path="user-details/:id" element={<UserListProvider><ConsultantTypeProvider><UserDetails /></ConsultantTypeProvider></UserListProvider>} />
                    <Route path="officer-absences" element={<OfficerAbsense />} />                 
                    <Route path="settings" element={<SettingsAll />} />
            </Route>
            <Route path="*" element={<NoPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    );
  }

  export default MainRoutes;
