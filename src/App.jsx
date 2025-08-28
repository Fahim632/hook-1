import { useEffect, useState } from "react";


function App() {
  // useEffect()
  const [todos,setTodos] = useState([])
  console.log(todos);
  
   
  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/todos")
    .then((res)=>res.json())
    .then((data)=>setTodos(data))
  },[])
  

  return (
    <div>
      <h1>okk cool</h1>
      {
        todos.slice(0, 10).map((item)=>(
          <ul>
            <li>{item.id}</li>
            <li>{item.title}</li>
          </ul>
        ))
      }
    </div>
  )
}

export default App
