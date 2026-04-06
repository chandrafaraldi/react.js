import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TodoList from './components/TodoList'

function CallName(props){

  return (
    <>
      <h1>Hello {props.name}</h1>
      <h1>Alamat {props.alamat}</h1>
    </>
  )
}
function User({name, phone}){
  return (
    <>
      <h1>Nama {name}</h1>
      <h1>phone {phone}</h1>
    </>
  )
}
  
function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("null")
const dataUser = {
  name: "vincensius chandra", 
  phone: "08123456789"
}
  
  return (
    <>
    <section>
      <h1>nama : {name}</h1>
      <input type="text" onChange={(e) => setName(e.target.value)} />

      {/* <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(count - 1)}>Kurang</button> */}
    </section>
      
    </>
  )
  
}

export default TodoList
