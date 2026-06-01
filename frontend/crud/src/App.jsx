import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {
  const [user,setuser] = useState([])

  useEffect(()=>{
    axios.get('/api/v1/user')
      .then(res => setuser(res.data))
      .catch(err => console.log(err))
  },[])

  return (
    <>
     <h1>User Management</h1>
     <h2>{user.length} Users</h2>
     {
      user.map((item,index)=>{
        return(
          <div key={index}>
            <h3>{item.name}</h3>
            <p>{item.email}</p>
            <p>{item.phone}</p>
            <p>{item.role}</p>
            <p>{item.status}</p>
          </div>
        )
      })  
     }
  
    </>
  )
}

export default App
