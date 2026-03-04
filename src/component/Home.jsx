import React,{ useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToPaste , updateToPaste } from "../Redux/pasteSlice"; 

const Home = () => {
    const [title,setTitle] = useState("");
    const [value,setValue] = useState("");
    const [searchParams,setSearchParams] = useSearchParams(); // iske baare me gpt pr search karo.
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();  // iske baare me bhi search kro.
    const allPastes = useSelector((state) => state.paste.pastes);

    useEffect(() => {
      console.log("inside use effect");
      if(pasteId){
        // console.log(allPastes);
        const paste = allPastes.find((p) => 
          p._id === pasteId
        );
        console.log("page found")
        // console.log(paste);
        setTitle(paste.title);
        setValue(paste.content);
      }
    },[pasteId])

    function createPaste(){
      const pastes = {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createdAt: new Date().toISOString(),
      }

      if(pasteId){
        // if paste id is available than we have to update the paste.
        dispatch(updateToPaste(pastes));

      } else {
        // if paste id is not available than we have to create the paste.
        dispatch(addToPaste(pastes));
      }

      // after creation or updation of paste.

      setTitle('');
      setValue('');
      setSearchParams({});
    }

  return (

    <div className='flex flex-col justify-center items-center gap-3 w-[100%]'>
    
        <div className='flex flex-row justify-center w-[80%]'>
          <input type="text" placeholder='Enter Title Here' value={title} onChange={(e)=> setTitle(e.target.value) } name="" id="" className='border-2 rounded-[5px] border-amber-50 p-2 w-[40rem] m-[1.5rem] bg-gray-800'/>
    
          <button className='border-2 rounded-[5px] border-amber-50 m-[1.5rem] px-[1rem]' onClick={createPaste}>
            {
                pasteId ? "Update Paste" : "Create Paste"
            }
          </button>
        
        </div>

        <div className='flex justify-center w-[80%] h-[80vh] mb-[2rem]'>
            <textarea name="" id="" value={value} placeholder="Enter Your content" onChange={(e)=>setValue(e.target.value)} className='border-2 rounded-[5px] bg-gray-800 border-amber-50 w-[90%] text-[1.5rem] font-mono px-[1rem]'/>
        </div>

    </div>
  )
}

export default Home

