import { useEffect, useState } from 'react'
import './App.css'
import Todolist from './component/Todolist'
import Todobox from './component/Todobox'
import CompliatedIncompleatedTodo from "./component/CompleatedIncompleatedTodo.jsx"

function App() {
  const [data, setData] = useState([]);
   
  const fetchData = async () => {
    fetch('http://localhost:3000/todos')
      .then(response => response.json())
      .then(json => setData(json))
  };
    
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Todobox todo={data} fetchData={fetchData} />
      <Todolist todo={data} fetchData={fetchData} />
      <CompliatedIncompleatedTodo todo={data} />
    </>
  )
}

export default App
