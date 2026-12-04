// Creating UI with React using Two way binding -> npm i react-router
/* 
import React, { useState } from 'react'

const App = () => {

  // Here we are using Two way bindding ->
  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  })

  const handleChange = (e)=>{
    setFormValues((prev)=>({...prev, [e.target.name]:e.target.value}))
  }

  const handleSubmit = (e)=>{
    e.preventDefault()
    console.log(formValues)

    setFormValues({
      title: "",
      description: "",
    })
  }

  return (
    <div className='bg-zinc-900 w-full min-h-screen p-10'>
      <h2 className='text-white font-semibold text-xl mb-4'>Notes App</h2>

      <form onSubmit={handleSubmit}  className='flex flex-col border border-amber-50 w-fit p-2 rounded gap-5'>
        <input onChange={handleChange} value={formValues.title} name="title" className='p-2 border border-amber-50 w-60 rounded font-semibold text-white' type="text" placeholder='Title'/>
        <input onChange={handleChange} value={formValues.description} name="description" className='p-2 border border-amber-50 w-60 rounded font-semibold text-white' type="text" placeholder='Description'/>
        <input className='bg-green-600 text-white p-1 rounded cursor-pointer' type="submit" />
      </form>
    </div>
  )
}

export default App
*/

// -------------------------------------------------------------------------------------------------------------------------------------------------------

// *) Create ->
// Api call -> npm i axios
// CORS -> Cross Origin Resource Shering -> Frontend and Backend ke port alag alag hain to Browser communicate nahi hone dega, ishi liye CROS policy use karte hain.
// npm install cors in backend

// app.js code -> Ye sab backend main hoga app.js main
// const cors = require("cors")

// app.use(cors({
// origin: "http://localhost:5173",
// }))

/*
import React, { useState } from "react";

// 1. import axios
import axios from "axios";

const App = () => {
  // Here we are using Two way bindding ->
  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  });

  // Targeting values -
  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // handle Submit button -
  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(formValues)

    // 2. Api call ->
    let res = await axios.post("http://localhost:3000/notes/create", formValues) // formValues -> Data bhejna padta hain.
    console.log(res)

    // Form Reset -
    setFormValues({
      title: "",
      description: "",
    });
  };

  return (
    <div className="bg-zinc-900 w-full min-h-screen p-10">
      <h2 className="text-white font-semibold text-xl mb-4">Notes App</h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col border border-amber-50 w-fit p-2 rounded gap-5"
      >
        <input
          onChange={handleChange}
          value={formValues.title}
          name="title"
          className="p-2 border border-amber-50 w-60 rounded font-semibold text-white"
          type="text"
          placeholder="Title"
        />
        <input
        minLength={10} // Ye minLength 10 ishi liye hain Q ki Shema main defined hain. // 3.
          onChange={handleChange}
          value={formValues.description}
          name="description"
          className="p-2 border border-amber-50 w-60 rounded font-semibold text-white"
          type="text"
          placeholder="Description"
        />
        <input
          className="bg-green-600 text-white p-1 rounded cursor-pointer"
          type="submit"
        />
      </form>
    </div>
  );
};

export default App; 
*/

// -------------------------------------------------------------------------------------------------------------------------------------------------------

import React, { useEffect, useState } from "react";

// import axios
import axios from "axios";
import NoteCard from "./components/NoteCard";

const App = () => {
  // Here we are using Two way bindding ->
  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  });

  // 3.
  const [allNotes, setAllNotes] = useState([]);

  // Targeting values -
  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // handle Submit button -
  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(formValues)

    //  Api call ->
    let res = await axios.post(
      "http://localhost:3000/notes/create",
      formValues,
    ); // formValues -> Data bhejna padta hain.
    console.log(res);

    // Form Reset -
    setFormValues({
      title: "",
      description: "",
    });
  };

  // 1. get - View All Notes
  let getAllNotes = async () => {
    try {
      let res = await axios.get("http://localhost:3000/notes/allNotes");
      // console.log(res);

      // 4.
      setAllNotes(res.data.data);
    } catch (error) {
      console.log("Error in get all notes api", error);
    }
  };

  // 2.
  useEffect(() => {
    getAllNotes();
  }, [allNotes]);

  return (
    <div className="bg-zinc-900 w-full min-h-screen p-10">
      <h2 className="text-white font-semibold text-xl mb-4">Notes App</h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col border border-amber-50 w-fit p-2 rounded gap-5"
      >
        <input
          onChange={handleChange}
          value={formValues.title}
          name="title"
          className="p-2 border border-amber-50 w-60 rounded font-semibold text-white"
          type="text"
          placeholder="Title"
        />
        <input
          minLength={10} // Ye minLength 10 ishi liye hain Q ki Shema main defined hain.
          onChange={handleChange}
          value={formValues.description}
          name="description"
          className="p-2 border border-amber-50 w-60 rounded font-semibold text-white"
          type="text"
          placeholder="Description"
        />
        <input
          className="bg-green-600 text-white p-1 rounded cursor-pointer"
          type="submit"
        />
      </form>

      <div className="flex gap-5 flex-wrap mt-5">
        {allNotes.map((val) => (
          <NoteCard key={val._id} note={val} />
        ))}
      </div>
    </div>
  );
};

export default App;
