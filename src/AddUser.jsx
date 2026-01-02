import React, { useState } from "react";
import { useNavigate } from "react-router";

const AddUser = () => {
  const [username, setUsername] = useState("");
  const [content, setContent] = useState("");
  const navigate=useNavigate();

  const handlePost = async (e) => {
    e.preventDefault();
    const url = "http://localhost:3000/posts";
    const response = await fetch(url, {
      method: "Post",
      body: JSON.stringify({ username, content }),
    });
    const result = await response.json();
    console.log(result);

    if (result) {
      alert("Post Created Successfully");
      navigate("/");
    }
  };

  return (
    <div>
      <form action="" onSubmit={handlePost}>
        <input
          type="text"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          name="username"
          id=""
          placeholder="Enter username"
        />
        <br />
        <br />
        <input
          type="text"
          onChange={(e) => {
            setContent(e.target.value);
          }}
          name="content"
          id=""
          placeholder="Write Post"
        />
        <br />
        <br />
      <input type="submit" value="Create" />
      </form>
    </div>
  );
};

export default AddUser;
