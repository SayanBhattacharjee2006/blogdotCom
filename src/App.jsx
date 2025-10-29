import { useDispatch } from 'react-redux';
import './App.css'
import { useEffect } from 'react';
import authService from './appwrite/auth';
import { login, logout } from './store/authSlice';
import { useState } from 'react';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(()=>{
    authService.getCurrentUser()
      .then(user =>{
        if ( user ) {
           dispatch(login(user));
        } else {
          dispatch(logout());
        }
      })
      .finally(()=>{
        setLoading(false);
      })
  },[])

  return !loading ? 
  (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
        {/* TODO:  <Outlet /> */}
        </main>
        <Footer />
      </div>
    </div>
  )   
  : <div>Loading...</div>
}

export default App
