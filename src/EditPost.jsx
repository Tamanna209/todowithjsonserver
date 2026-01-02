import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const EditPost = () => {
  const [username, setUsername] = useState("");
  const [content, setContent] = useState("");
  const { id } = useParams();
  const naviagte=useNavigate();
  console.log(id);
  const url = "http://localhost:3000/posts/"+id;

  const getPost = async () => {
    const response = await fetch(url);
    const res = await response.json();
    console.log(res);
    setUsername(res.username);
    setContent(res.content);
  };

  useEffect(() => {
    getPost();
  }, []);
  const hanldeEdit=async(e)=>{
    e.preventDefault();
    console.log("beta g lo update wala", username, content);
    
    const response=await fetch(url, {
        method:'Put',
        body:JSON.stringify({username, content})
    })
    const result=await response.json();
    console.log(result);
    
    if(result){
        alert("Post updated succesfully");
        naviagte('/');
    }
  }

  console.log("hey..", username, content);

  return (
    <div>
      <form action="" onSubmit={hanldeEdit}>
        <input type="text" onChange={(e)=>setUsername(e.target.value)}  name="username" id="" defaultValue={username} />
        <br />
        <br />
        <input type="text" onChange={(e)=>setContent(e.target.value)} name="content" id="" defaultValue={content} />
        <br />
        <br />
        <input type="submit" value="Update" />
      </form>
    </div>
  );
};

export default EditPost;
