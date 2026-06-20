import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'


const App = () => {
  const [userData, setuserData] = useState([])

  const [index, setindex] = useState(1)
   

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)


    setuserData(response.data)
    console.log(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData='Loading...'

  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
      return <div key={idx}>
      
      <Card elem={elem}/>
      
      </div>
    })
  }


  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
       <h1 className='fixed-text-6xl'>{index}</h1>
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>

      <div className='flex justify-center  gap-6 items-center p-4'>
        <button className='bg-amber-400 active:scale-95 text-sm text-black rounded px-4 py-2 font-semibold'
        onClick={() =>{
          setuserData([])
          if(index>1){
          setindex(index-1);
          printUserData='Loading...'
          }
        }}>
          Prev</button>
          <h4>Page {index}</h4>
        
        <button className='bg-amber-400 active:scale-95 text-sm text-black rounded px-4 py-2 font-semibold'
         onClick={()=>{
          setuserData([])
          setindex(index+1);
          printUserData='Loading...'
         
         
         }}>
          Next </button>
      </div>


    </div>
  )
}

export default App