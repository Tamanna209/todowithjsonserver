import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router';
import AddUser from './AddUser';
import Users from "./Users"
import Navbar from './Navbar';
import EditPost from "./EditPost"
const App = () => {
  const [loading, setLoading]=useState(false);
  const [posts, setPosts]=useState([]);

 
   useEffect(()=>{
    setLoading(true);
    userList();
  }, [])
   const userList=async()=>{
     const url='http://localhost:3000/posts';
     let response=await fetch(url);
     let result=await response.json();
     console.log(result);
     setPosts(result);
     setLoading(false);
  }

  // console.log("post data" , posts)
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Users/>}/>
        <Route path='/add' element={<AddUser/>}/>
        <Route path='/edit/:id' element={<EditPost/>}/>
      </Routes>
     
    </div>
  )
}

export default App;
