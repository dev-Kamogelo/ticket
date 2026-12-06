import './App.css'
import { useState } from 'react';
import Header from './components/Header';
import ContactPage from './pages/ContactPage';
//import TicketPage from './pages/TicketPage';

function App() {
  const [page, setPage] = useState('contact')

  return (
    <div>
      <Header onNavigation={setPage}/>

      <div>
        {page === 'contact' && <ContactPage />}
        {/*{page === 'tickets' && <TicketPage />}*/}
      </div>
    </div>
  )
}

export default App;