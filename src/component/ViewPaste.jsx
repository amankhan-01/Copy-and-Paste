import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast';

const ViewPaste = () => {

  const {id} = useParams();
  const allpastes = useSelector((state) => state.paste.pastes);

  const paste = allpastes.filter((p) => p._id === id)[0];

  console.log("final paste: ",paste);

  return (
    <div className='flex flex-col justify-center items-center gap-3 w-[100%]'>
    
      <div className='flex flex-row justify-center w-[80%]'>
        <input type="text" placeholder='Enter Title Here'  disabled value={paste.title} name="" id="" className='border-2 rounded-[5px] border-amber-50 p-2 w-[40rem] m-[1.5rem] bg-gray-800'/>

        <button className='border-2 border-amber-50 rounded-[5px] px-[1rem] py-[0.5rem]   hover:border-amber-400 hover:text-amber-300 m-[1.5rem]' onClick={()=>{
          navigator.clipboard.writeText(paste?.content);  // this line is used to copy the data.
          toast.success("Copied")
          }}>
          Copy
        </button>
        
      </div>

      <div className='flex justify-center w-[80%] h-[80vh] mb-[2rem]'>
        <textarea name="" id=""  disabled value={paste.content} placeholder="Enter Your content" className='border-2 rounded-[5px] bg-gray-800 border-amber-50 w-[90%] text-[1.5rem] font-mono px-[1rem]'/>
      </div>

    </div>
  )
}

export default ViewPaste
