import React, { useEffect, useState } from 'react'
import AddUser from './AddUser';
import { Link, useNavigate } from 'react-router';

// import {Routes, Route} from 'react-router'
const Users= () => {
  const [loading, setLoading]=useState(false);
  const [posts, setPosts]=useState([]);
const naviagte=useNavigate();
 
   useEffect(()=>{
    setLoading(true);
    userList();
  }, [])
   const url='http://localhost:3000/posts';
  
   const userList=async()=>{  
     let response=await fetch(url);
     let result=await response.json();
     console.log(result);
     setPosts(result);
     setLoading(false);
  }
  const handleDeletePost=async(id)=>{

    console.log(id);
    
     const response=await fetch(url+"/"+id, {
        method:'Delete'
     })
     const res=await response.json();
     if(res){
        alert("Post deleted Successfully");
        userList();
     }
  }
  
  const handleEditPost=(id)=>{
       naviagte('/edit/'+id)
  }
  // console.log("post data" , posts)
  return (
    <div>
       <div style={{display:'flex',wrap:'nowrap', width:'90%', justifyContent:"space-around", border:'1px solid', fontSize:'large', fontWeight:"bold", marginTop:'5%'}}>
              <p>username</p>
              <p>Content</p>
              <p>Actions</p>
            </div>
         {
          !loading? posts.map((post)=>(
            <div style={{display:'flex',wrap:'nowrap', width:'90%', justifyContent:"space-around", border:'1px solid'}} key={post.id}>
              <p> {post.username}</p>
              <p style={{width:'25%'}}> {post.content}</p>
            
             <p   style={{display:'flex', justifyContent:'space-between', width:'9%'}}><button onClick={()=>handleDeletePost(post.id)}>Delete</button> 
              <button onClick={()=>handleEditPost(post.id)}>Edit</button></p> 
            </div>
         )) : <h4>Loading...</h4>
         }
    </div>
  )
}

export default Users
