import React, { lazy, Suspense } from 'react'
import './App.css';
import SideBarComponent from './components/side-bar/SideBarComponent'
import TopBar from './components/top-bar/TopBar'
import { Route, Routes, useLocation } from 'react-router-dom'
import AutoLogout from './customhooks/AutoLogout'
import AuthGuard from './customhooks/AuthGuard';
const Login = lazy(() => import('./screens/auth/Login'))
const Registration = lazy(() => import('./screens/auth/Registration'))
const LandingPage = lazy(() => import('./screens/landing-page/LandingPage'))
const Dashboard = lazy(() => import('./screens/dashboard/Dashboard'))
const CalendarComponent = lazy(() => import('./screens/calendar/CalendarComonent'))
const PublicChatBot = lazy(() => import('./screens/chatbot/PublicChatBot'))

const ManageExperts = lazy(() => import('./screens/experts/ManageExperts'))
const AddExperts = lazy(() => import('./screens/experts/AddExperts'))
const UpdateExperts = lazy(() => import('./screens/experts/UpdateExperts'))

const ManageFirms = lazy(() => import('./screens/firms/ManageFirms'))
const AddFirms = lazy(() => import('./screens/firms/AddFirms'))
const UpdateFirms = lazy(() => import('./screens/firms/UpdateFirms'))

const ManageCustomer = lazy(() => import('./screens/customer/ManageCustomer'))
const AddCustomer = lazy(() => import('./screens/customer/AddCustomer'))
const UpdateCustomer = lazy(() => import('./screens/customer/UpdateCustomer'))

const ManageCaseDetails = lazy(() => import('./screens/caseDetails/ManageCaseDetails'))
// const AddCustomer = lazy(() => import('./screens/customer/AddCustomer'))
const UpdateCaseDetails = lazy(() => import('./screens/caseDetails/UpdateCaseDetails'))

const App = () => {
  const location = useLocation();

  const topBarShow = [
    "/",
    "/sign-in",
    "/sign-up",
    "/chat-bot"
  ]
  const sideBarHide = [
    "/",
    "/sign-in",
    "/sign-up",
    "/chat-bot"
  ]
  const protectedRoutes = [
    "/dashboard",
    "/dashboard/calendar",
    "/experts",
    "/add-experts",
    "/experts/:eid",
    "/firms",
    "/add-firms",
    "/firms/:fid",
    "/customer",
    "/add-customer",
    "/customer/:cid",
    "/case",
    // "/add-case",
    "/case/:cid",
  ];

  const topBar = topBarShow.includes(location.pathname);
  const sideBar = sideBarHide.includes(location.pathname);
  const isProtected = protectedRoutes.includes(location.pathname);
  const appContent = (
    <Routes>
      <Route path='/'>
        <Route index element={<Suspense fallback={<div>Loading...</div>}><LandingPage /></Suspense>} />
        <Route path='sign-in' element={<Suspense fallback={<div>Loading...</div>}><Login /></Suspense>} />
        <Route path='sign-up' element={<Suspense fallback={<div>Loading...</div>}><Registration /></Suspense>} />
        <Route path='dashboard'>
          <Route index element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><Dashboard /></AuthGuard></Suspense>} />
          <Route path='calendar' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><CalendarComponent /></AuthGuard></Suspense>} />
        </Route>
        <Route path='chat-bot' element={<Suspense fallback={<div>Loading...</div>}><PublicChatBot /></Suspense>} />
        <Route path='experts'>
          <Route index element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><ManageExperts /></AuthGuard></Suspense>} />
          <Route path='add-experts' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><AddExperts /></AuthGuard></Suspense>} />
          <Route path=':eid' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><UpdateExperts /></AuthGuard></Suspense>} />
        </Route>
        <Route path='firms'>
          <Route index element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><ManageFirms /></AuthGuard></Suspense>} />
          <Route path='add-firms' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><AddFirms /></AuthGuard></Suspense>} />
          <Route path=':fid' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><UpdateFirms /></AuthGuard></Suspense>} />
        </Route>
        <Route path='customer'>
          <Route index element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><ManageCustomer /></AuthGuard></Suspense>} />
          <Route path='add-customer' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><AddCustomer /></AuthGuard></Suspense>} />
          <Route path=':cid' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><UpdateCustomer /></AuthGuard></Suspense>} />
        </Route>
        <Route path='case'>
          <Route index element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><ManageCaseDetails /></AuthGuard></Suspense>} />
          {/* <Route path='add-customer' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><AddCustomer /></AuthGuard></Suspense>} /> */}
          <Route path=':cid' element={<Suspense fallback={<div>Loading...</div>}><AuthGuard><UpdateCaseDetails /></AuthGuard></Suspense>} />
        </Route>
      </Route>
    </Routes>
  )
  return (
    <>
      {topBar && <TopBar />}
      <div className="app">
        {!sideBar && <SideBarComponent />}
        <div className="content">
          {isProtected ? (
            <AutoLogout>{appContent}</AutoLogout>
          ) : (
            appContent
          )}
        </div>
      </div>
    </>
  )
}

export default App