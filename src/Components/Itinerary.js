import React, { useCallback, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { app, database } from './firebaseConfig';
import { collection, addDoc, getDocs, onSnapshot } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

const Itinerary = () => {
    const navigate = useNavigate();
    const HandleClick = () => {
        navigate("/")
    };
    // const auth = getAuth();
    // const user = auth.currentUser;
    // const ID = user.uid;
    
    const [data, setData] = useState({});
    const mycollection = collection(database, 'itineraries');

    const handleInput = (event) => {
        let newInput = { [event.target.name]: event.target.value }
        setData({ ...data, ...newInput });
    }
    
    const handleSubmit = () => {

        // if (user) {
        //     addDoc(mycollection, {  id:user.uid,destination: data.destination, from: data.from, to: data.to })
        //         .then((response) => {
        //             alert("Data added successfully");
        //         })
        //         .catch((err) => { alert(err.message) });
        // } else {
        //     alert("Login to start using this page");
        // }

    };
    useEffect(() => {
        // const auth = getAuth();
        // onAuthStateChanged(auth, (user) => {
        //     if (user) {
        //         console.log(user.email + ' logged in');
        //     } else {
        //         console.log('Login to use this webpage');
        //         navigate('/Login'); // Redirect to login if not logged in
        //     }
        });
    // }, [navigate]);
    // onSnapshot(mycollection2, (data)=>{
    //     console.log(data.docs.map((item)=>{
    //       return item.data();
    //     }));
    //   })

    return (
        <div className='Itinerary'>

            {/* <input name="id" type='hidden' value={ID} /> */}
            <div className='Destination'>
                <input name="destination" type="search" placeholder='Enter destination' onChange={(event) => handleInput(event)} />
            </div>


            <div className='trip'>
                <p>PLAN A NEW TRIP</p>
            </div>


            <div className='wrap'>
                <div className='From'>
                    <input name="from" type="date" placeholder='From' onChange={(event) => handleInput(event)} />
                </div>
                <div className='To'>
                    <input name="to" type="date" placeholder='To' onChange={(event) => handleInput(event)} />
                </div>
            </div>

            <div className='plan'>
                <Link to="/Plan"><button onClick={event => {
                handleSubmit();
                HandleClick();
            }}>Plan Itinerary</button></Link>
            </div>
            <div className='group-tourism'>
                <Link to="/GroupTourism"><button>Group Tourism</button></Link>
            </div>
        </div>
        
    )
}
export default Itinerary;
