import React, { useState, useEffect, useCallback } from 'react';

// Public Components
import Navbar from './components/Navbar';
import PublicLeadForm from './components/PublicLeadForm';
import ProductsPage from './components/ProductsPage';
import WhyLeadFlowPage from './components/WhyLeadFlowPage';
import LoginPage from './components/LoginPage';
import Footer from './components/Footer';

// Dashboard Layout & Protected Route Guard
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Dashboard Views
import DashboardOverviewPage from './components/admin/DashboardOverviewPage';
import LeadsPage from './components/admin/LeadsPage';
import LeadDetailsPage from './components/admin/LeadDetailsPage';
import PipelinePage from './components/admin/PipelinePage';
import TeamMembersPage from './components/admin/TeamMembersPage';
import GlobalActivitiesPage from './components/admin/GlobalActivitiesPage';
import SettingsPage from './components/admin/SettingsPage';

// Services
import { authService } from './services/services';
import { getStoredToken, getStoredUser } from './api';

const parseUrlToState = (pathname, currentUser) => {
  const path = pathname || '/';

  if (currentUser) {
    const isMember = currentUser.role === 'ROLE_MEMBER';
    const defaultRoute = isMember ? '/member/dashboard' : '/admin/dashboard';

    if (path.includes('/leads/')) {
      const parts = path.split('/leads/');
      const leadId = parts[1];
      if (leadId && leadId !== 'details') {
        return {
          activeTab: 'workspace',
          currentRoute: isMember ? '/member/leads/details' : '/admin/leads/details',
          selectedLeadId: leadId
        };
      }
    }

    if (path.startsWith('/admin') || path.startsWith('/member')) {
      if (isMember && path.includes('/admin/team')) {
        return { activeTab: 'workspace', currentRoute: defaultRoute, selectedLeadId: null };
      }
      return { activeTab: 'workspace', currentRoute: path, selectedLeadId: null };
    }

    return { activeTab: 'workspace', currentRoute: defaultRoute, selectedLeadId: null };
  } else {
    if (path === '/products') return { activeTab: 'products', currentRoute: '', selectedLeadId: null };
    if (path === '/why') return { activeTab: 'why', currentRoute: '', selectedLeadId: null };
    if (path === '/login') return { activeTab: 'login', currentRoute: '', selectedLeadId: null };
    return { activeTab: 'public', currentRoute: '', selectedLeadId: null };
  }
};

export default function App() {
  const [user, setUser] = useState(getStoredUser());

  const initialState = parseUrlToState(window.location.pathname, getStoredUser());
  const [activeTab, setActiveTab] = useState(initialState.activeTab);
  const [currentRoute, setCurrentRoute] = useState(initialState.currentRoute);
  const [selectedLeadId, setSelectedLeadId] = useState(initialState.selectedLeadId);

  const updateStateFromPath = useCallback((pathname, currentUser) => {
    const state = parseUrlToState(pathname, currentUser);
    setActiveTab(state.activeTab);
    setCurrentRoute(state.currentRoute);
    setSelectedLeadId(state.selectedLeadId);
  }, []);

  // Listen for browser Back / Forward popstate events
  useEffect(() => {
    const handlePopState = () => {
      updateStateFromPath(window.location.pathname, user);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user, updateStateFromPath]);

  // Validate token on initial mount
  useEffect(() => {
    if (getStoredToken()) {
      authService.getMe()
        .then((u) => {
          setUser(u);
          const state = parseUrlToState(window.location.pathname, u);
          setActiveTab(state.activeTab);
          setCurrentRoute(state.currentRoute);
          setSelectedLeadId(state.selectedLeadId);
        })
        .catch(() => handleLogout());
    }

    const handleExpired = () => handleLogout();
    window.addEventListener('auth-session-expired', handleExpired);
    return () => window.removeEventListener('auth-session-expired', handleExpired);
  }, []);

  // Scroll window to top whenever switching public tabs or internal workspace routes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab, currentRoute, selectedLeadId]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setActiveTab('public');
    setCurrentRoute('');
    setSelectedLeadId(null);
    if (window.location.pathname !== '/') {
      window.history.pushState({ tab: 'public' }, '', '/');
    }
  };

  const handleLoginSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    setActiveTab('workspace');
    const defaultRoute = authenticatedUser.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/member/dashboard';
    setCurrentRoute(defaultRoute);
    setSelectedLeadId(null);
    window.history.pushState({ route: defaultRoute }, '', defaultRoute);
  };

  const handlePublicTabChange = (tab, pushHistory = true) => {
    setActiveTab(tab);
    let path = '/';
    if (tab === 'products') path = '/products';
    if (tab === 'why') path = '/why';
    if (tab === 'login') path = '/login';

    if (pushHistory && window.location.pathname !== path) {
      window.history.pushState({ tab }, '', path);
    }
  };

  const handleNavigate = (route, pushHistory = true) => {
    let newPath = route;
    let leadId = null;
    let targetRoute = route;

    if (route.includes('/leads/')) {
      leadId = route.split('/leads/')[1];
      const isMember = user?.role === 'ROLE_MEMBER';
      targetRoute = isMember ? '/member/leads/details' : '/admin/leads/details';
      newPath = isMember ? `/member/leads/${leadId}` : `/admin/leads/${leadId}`;
    }

    setSelectedLeadId(leadId);
    setCurrentRoute(targetRoute);
    setActiveTab('workspace');

    if (pushHistory && window.location.pathname !== newPath) {
      window.history.pushState({ route: targetRoute, leadId }, '', newPath);
    }
  };

  // Dynamic Header Title Calculation
  const getHeaderTitle = () => {
    const isMember = user?.role === 'ROLE_MEMBER';
    if (currentRoute.includes('/dashboard')) return isMember ? 'Member Sales Workspace' : 'Admin Sales Overview';
    if (currentRoute.includes('/leads/details')) return `Lead Record #${selectedLeadId}`;
    if (currentRoute.includes('/leads')) return isMember ? 'My Assigned Leads' : 'All Sales Leads Directory';
    if (currentRoute.includes('/pipeline')) return isMember ? 'My Sales Pipeline' : 'Global Sales Pipeline';
    if (currentRoute.includes('/team')) return 'Team Directory & Management';
    if (currentRoute.includes('/activities')) return isMember ? 'My Activity Feed' : 'Global Activity Audit Log';
    if (currentRoute.includes('/settings')) return 'Account & Platform Settings';
    return 'LeadFlow CRM';
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      
      {/* Public Top Navbar - Shown strictly for unauthenticated guests, hidden on login page */}
      {!user && activeTab !== 'login' && (
        <Navbar
          user={user}
          activeTab={activeTab}
          setActiveTab={(tab) => handlePublicTabChange(tab)}
          onLogout={handleLogout}
        />
      )}

      {/* Main App Content */}
      <main className="flex-1 w-full">
        
        {/* Authenticated Workspace (Admin / Member Portal Only) */}
        {user ? (
          <ProtectedRoute user={user} onNavigateLogin={() => handlePublicTabChange('login')}>
            <AdminLayout
              user={user}
              currentRoute={currentRoute}
              onNavigate={(route) => handleNavigate(route)}
              onLogout={handleLogout}
              title={getHeaderTitle()}
            >
              {/* Dashboard Overview */}
              {(currentRoute === '/admin/dashboard' || currentRoute === '/member/dashboard') && (
                <DashboardOverviewPage user={user} onNavigate={handleNavigate} />
              )}

              {/* Leads List */}
              {(currentRoute === '/admin/leads' || currentRoute === '/member/leads') && (
                <LeadsPage currentUser={user} onNavigate={handleNavigate} />
              )}

              {/* Lead Details */}
              {(currentRoute === '/admin/leads/details' || currentRoute === '/member/leads/details') && selectedLeadId && (
                <LeadDetailsPage
                  leadId={selectedLeadId}
                  currentUser={user}
                  onBack={() => handleNavigate(user?.role === 'ROLE_MEMBER' ? '/member/leads' : '/admin/leads')}
                />
              )}

              {/* Pipeline Kanban */}
              {(currentRoute === '/admin/pipeline' || currentRoute === '/member/pipeline') && (
                <PipelinePage currentUser={user} onNavigate={handleNavigate} />
              )}

              {/* Admin-Only Team Directory */}
              {currentRoute === '/admin/team' && (
                <ProtectedRoute user={user} requiredRole="ROLE_ADMIN">
                  <TeamMembersPage />
                </ProtectedRoute>
              )}

              {/* Activities Feed */}
              {(currentRoute === '/admin/activities' || currentRoute === '/member/activities') && (
                <GlobalActivitiesPage />
              )}

              {/* Settings Page */}
              {(currentRoute === '/admin/settings' || currentRoute === '/member/settings') && (
                <SettingsPage currentUser={user} />
              )}
            </AdminLayout>
          </ProtectedRoute>
        ) : (
          <div className="animate-fade-in">
            {/* Public Contact Sales Form */}
            {activeTab === 'public' && <PublicLeadForm />}

            {/* Public Products Showcase */}
            {activeTab === 'products' && (
              <ProductsPage onSelectProductForInquiry={() => handlePublicTabChange('public')} />
            )}

            {/* Public Why LeadFlow Page */}
            {activeTab === 'why' && (
              <WhyLeadFlowPage
                onContactSales={() => handlePublicTabChange('public')}
                onExploreProducts={() => handlePublicTabChange('products')}
              />
            )}

            {/* Dedicated Unified Login Page */}
            {activeTab === 'login' && (
              <LoginPage
                onLoginSuccess={handleLoginSuccess}
                onNavigateHome={() => handlePublicTabChange('public')}
              />
            )}
          </div>
        )}

      </main>

      {!user && (
        <Footer />
      )}
    </div>
  );
}
