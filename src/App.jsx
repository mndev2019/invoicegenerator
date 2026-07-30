
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Layout/Layout'
import { ToastContainer } from 'react-toastify'
import Dashboard from './Pages/Dashboard'
import ViewUser from './Pages/User/ViewUser'
import AddUser from './Pages/User/AddUser'
import GenerateInvoice from './Pages/Invoice/GenerateInvoice'
import InvoiceHistory from './Pages/Invoice/InvoiceHistory'
import RenewSubscription from './Pages/Renewals/RenewSubscription'
import RenewalHistory from './Pages/Renewals/RenewalHistory'
import InvoiceTemplate from './Pages/Invoice/InvoiceTemplate'
import Settings from './Pages/Setting/Settings'
import ViewInvoice from './Pages/Invoice/ViewInvoice'










function App() {
  const ThemeRoutes = createBrowserRouter(
    createRoutesFromElements(
      <>
        {/* <Route path='/' element={<Navigate to="/login" replace />} />
        <Route path='/login' element={<Login />} /> */}
        <Route path='/' element={<Layout />}>
          <Route path='/' element={<Dashboard />} />
          <Route path='/users' element={<ViewUser/>}/>
          <Route path='/add-user' element={<AddUser/>}/>
          <Route path='/generate-invoice' element={<GenerateInvoice/>}/>
          <Route path='/invoice-history' element={<InvoiceHistory/>}/>
          <Route path="/view-invoice/:id"  element={<ViewInvoice />}/>
          <Route path="/invoice-template" element={<InvoiceTemplate/>}/>
          <Route path='/renew-subscription' element={<RenewSubscription/>}/>
          <Route path='/renewals-history' element={<RenewalHistory/>}/>
          <Route path='/setting' element={<Settings/>}/>
         
         


        </Route>


      </>
    )
  )

  return (
    <>
    <ToastContainer position="top-right" autoClose={2000} />
      <RouterProvider router={ThemeRoutes} />
    </>
  )
}

export default App
