import React, { useState } from "react";

const App = () =>{
  const [title, settitle] = useState('')
  const[details, setdetails] = useState('')
  const[task,settask]=useState([])

  function submitHandler(e){
    e.preventDefault()
    console.log("Form is Submitted",title,details);

   const copyTask=[...task]
    copyTask.push({title,details})
    settask(copyTask)
    console.log(copyTask)
    settitle('')
    setdetails('')
  }

  function deleteNote(idx){
  const copyTask=[...task]
  copyTask.splice(idx,1)
  settask(copyTask)
  }


  return (
    <div className="h-screen w-screen bg-black text-white lg:flex">
      <form onSubmit={submitHandler}className="flex flex-col p-10 gap-5 lg:w-1/2">
        <h1 className="text-2xl font-bold text-center">Add Notes</h1>

        <input
        value={title}
        onChange={(e)=>
          {
           settitle(e.target.value)}}
          type="text"
          placeholder="Enter Notes heading"
          className="border-2 w-full font-medium border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea value={details}
        onChange={(e)=>{setdetails(e.target.value)}}
          placeholder="Enter Notes Description"
          className="border-2 border-gray-300 w-full font-medium h-32 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button className="w-full font-bold text-lg border-2 border-gray-600 rounded p-4 focus:ring-2">
          Add Note
        </button>
      </form>

      {/* RIGHT SIDE */}
      <div className="lg:w-1/2 lg:border-l-2 border-gray-600 pl-2 pr-5 py-5 flex flex-col">
        <h1 className="text-4xl font-bold mb-6">Recent Notes</h1>

        {/* Cards row */}
        <div className="flex flex-wrap gap-5 items-start justify-start mt-6 h-full overflow-auto">
          {
          task.map(function(elem,idx){
          return <div key={idx} className="w-40 h-56 rounded-2xl py-8 bg-cover bg-center  bg-[url('https://tse4.mm.bing.net/th/id/OIP.uy77yvRpcEwUimpenE_wRwHaJR?cb=defcache2&pid=ImgDet&defcache=1&w=188&h=236&c=7&dpr=1.3&o=7&rm=3')] text-black p-4">
            <h3 className="text-lg mt-2 font-bold">{elem.title}</h3>
            <p className="text-medium mt-1 font-medium text-gray-700">{elem.details}</p>

            {/* delete */}
         <button onClick={() => deleteNote(idx)}
         className="w-30 cursor-pointer active:scale-95 bg-amber-600  mt-18 text-bold focus:ring-2 focus:border-amber-100 text-white">Delete</button>
          </div>


          })}
             
          
        </div>
      </div>
    </div>
  );
}

export default App;

