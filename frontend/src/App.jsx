import React from 'react'
import './App.css'
import Supplier from './pages/Supplier/Supplier'
import SupplierPage from './pages/Supplier/SupplierPage'
import { BrowserRouter as Router, useRoutes  } from 'react-router-dom'
import routes from './routes'

function AppRoutes() {
  const routing = useRoutes(routes);
  return routing;
}
function App() {
  return (
   <Router>
      <AppRoutes />
    </Router>
    
  )
}

export default App
