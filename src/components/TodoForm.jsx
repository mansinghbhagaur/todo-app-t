import React, { useState } from 'react'
import { Button } from './Button'
export const TodoForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");


  const handleSubmit = () => {
    alert("Form submitted successfully");
    console.log("Title : ", title);
    console.log("Description : ", description);
    setTitle("");
    setDescription("");
  }
    return (
    <>
    <h1>Todo Form</h1>
    <label>Task Name:<br/> </label>
    <input value={title || ""} placeholder='Enter your Task'  onChange={(e)=> setTitle(e.target.value)}/> <br/>
    <label>Description Tashiya man:<br/> </label>
    <input value={description || ""} placeholder='Enter your description' onChange={(e)=> setDescription(e.target.value)} />
    <br/>
    <Button text="Add" onClick={handleSubmit} />
    </>
  )
}













//   return (
//     <>
//     <h1>Todo Form</h1>
//     {/* <form onSubmit={handleSubmit}> */}
//     <label>Task Name:<br/> </label>
//     <input /> <br/>
//     <label>Description Tashiya man:<br/> </label>
//     <input />
//     <br/>
//     1<Button />
//     {/* 2<Button onClick={handleSubmit} text="abc" style={{color:"pink", borderRadius: "50%"}} /> */}
//     {/* 3<Button onClick={handleShareSubmit} text="Hi" /> */}

//     {/* <button onClick={()=>handleSubmit()}>Submit</button> */}
//     {/* <input type="submit" value="Submit" /> */}
//     {/* </form> */}
//     </>
//   )
// }
