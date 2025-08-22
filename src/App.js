import './App.css';
import React, { useState } from 'react';
import Itinerary from './Components/Itinerary';
import Desktop1 from './Components/Desktop1';
import Homepage from './Components/Homepage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Components/Login';
import Register from './Components/Register';
import Plan from './Components/Plan';
import Map from './Components/Map';  
import Flashcard from './Components/Flashcard';
import FlashcardList from './Components/FlashcardList';
import GroupTourism from './Components/GroupTourism';
import axios from 'axios';


import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
  


function App() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      const response = await axios.post('http://localhost:5000/register', {
        email: email,
        password: password,
      });
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }




   return (
    <div className='head'>
      
      
    <Router>
      
      <Routes>
          <Route path="/" element={<Homepage />} /><Route path="/Itinerary" element={<Itinerary />} />
          <Route path='/Login' element={<Login/>}/>
          <Route path='/Register' element={<Register/>}/>
          <Route path='/Plan' element={<Plan/>}/>
          <Route path='/GroupTourism' element={<GroupTourism/>}/>

      </Routes>
      
    </Router>
    </div>

    
  )
  
}
}



export default App;

