import React, {useCallback, useState, Component} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FlashcardList from './FlashcardList';
import Map from './Map';


const Plan = () => {
    const[place, setPlace] = React.useState([]);

        const flashcards = [
          
            { id: 1, name: 'Nashik', photoUrl: '' },
            { id: 2, name: 'Pune', photoUrl: ''},
            { id: 3, name: 'Mumbai', photoUrl: '' },
            { id: 3, name: 'Mumbai', photoUrl: '' },
            { id: 3, name: 'Mumbai', photoUrl: '' },
            { id: 3, name: 'Mumbai', photoUrl: '' },
            { id: 2, name: 'Pune', photoUrl: ' '}
        ];
    
        return (

          <div className='main'>
            <div className="app">
                <FlashcardList flashcards={flashcards} />
            </div>
            <div className="alignmap">
            <Map />
            </div>
          </div>
        );
    
}
export default Plan;