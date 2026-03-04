import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { removeFromPaste } from '../Redux/pasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  console.log(pastes);
  const dispatch = useDispatch();
  const [searchTerm,setSearchTerm] = useState('');

  const filteredData = pastes.filter(
    (paste) =>  paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId){
    dispatch(removeFromPaste(pasteId));
  }

  function handleShare (pasteId) {
    if (!pasteId) return;

    const shareableLink = `${window.location.origin}/?pasteId=${pasteId}`;

    navigator.clipboard.writeText(shareableLink)
    .then(() => {
      toast.success("Link copied to clipboard!");
    })
    .catch(() => {
      toast("Failed to copy link");
    });
  };

  return (
    <div className='flex flex-col justify-center items-center gap-3 w-[100%] p-[1rem]'>
      <div className='w-[80%] m-[1rem]'>
        <input type="search" placeholder='search here' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}  className = "border-2 rounded-[20px] border-amber-50 bg-gray-800 p-[1rem] w-[100%]" />
      </div>

      <div className='w-[80%] font-bold fo flex flex-col gap-5'>
        {
          filteredData. length > 0 && 
          filteredData.map(
            (paste) => {
              return (
                <div className='border-2 border-amber-50 bg-gray-800 p-2 rounded-[5px] flex flex-col gap-4 justify-center items-center' key={paste?._id}>
                  <div>
                    {
                      paste.title
                    }
                  </div>

                  <div>
                    {
                      paste.content
                    }
                  </div>

                  <div className='flex flex-row place-content-evenly w-[100%]'>
                    <button className='border-2 border-amber-50 rounded-[5px] px-[1rem] py-[0.5rem] hover:border-amber-400 hover:text-amber-300'>
                      <a href={`/?pasteId=${paste?._id}`}>
                      Edit
                      </a>
                    </button>

                    <button className='border-2 border-amber-50 rounded-[5px] px-[1rem] py-[0.5rem] hover:border-amber-400 hover:text-amber-300'
                    >
                      <a href={ `/paste/${paste?._id}` } >
                        View
                      </a>
                    </button>

                    <button className='border-2 border-amber-50 rounded-[5px] px-[1rem] py-[0.5rem] hover:border-amber-400 hover:text-amber-300' onClick={() => handleDelete(paste?._id)}>
                      Delete
                    </button>

                    <button className='border-2 border-amber-50 rounded-[5px] px-[1rem] py-[0.5rem] hover:border-amber-400 hover:text-amber-300' onClick={()=>{
                      navigator.clipboard.writeText(paste?.content);  // this line is used to copy the data.
                      toast.success("Copied")
                    }}>
                      Copy
                    </button>

                    <button className='border-2 border-amber-50 rounded-[5px] px-[1rem] py-[0.5rem] hover:border-amber-400 hover:text-amber-300' onClick={() => handleShare(paste?._id)}>
                      Share
                    </button>

                  </div>

                  <div>
                    {paste.createdAt}
                  </div>
    
                </div>
              )
            }
          )
        }
      </div>
    </div>
  )
}

export default Paste

