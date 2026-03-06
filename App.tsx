import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import MobileContainer from './src/components/MobileContainer';
import PlaceholderPage from './src/components/PlaceholderPage';

import Splash from './src/pages/Splash';
import Home from './src/pages/Home';
import Search from './src/pages/Search';
import NotFound from './src/pages/NotFound';

const App: React.FC = () => {
  return (
    <Theme appearance="inherit" radius="large" scaling="100%">
      <Router>
        <MobileContainer>
          <Routes>
            <Route path="/" element={<Splash />} />
            
            {/* Fully Implemented Customer App Routes */}
            <Route path="/home" element={<Home />} />
            <Route path="/search" element={<Search />} />
            
            {/* Shell Routes for Customer App */}
            <Route path="/jobs" element={<PlaceholderPage title="My Jobs" />} />
            <Route path="/profile" element={<PlaceholderPage title="User Profile" />} />
            <Route path="/worker/:id" element={<PlaceholderPage title="Worker Profile" showNav={false} />} />
            
            {/* Shell Routes for Other Modules */}
            <Route path="/worker-app" element={<PlaceholderPage title="Worker App Dashboard" showNav={false} />} />
            <Route path="/agent-app" element={<PlaceholderPage title="Agent App Dashboard" showNav={false} />} />
            <Route path="/admin-dashboard" element={<PlaceholderPage title="Admin Web Dashboard" showNav={false} />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </MobileContainer>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
        />
      </Router>
    </Theme>
  );
}

export default App;