import React, { useState } from 'react';
import './App.css';
import Todo from './Todo.jsx';

const App = () => {

  const [input, setInput] = useState("");
  const [item, setItem] = useState([]);

  const inputEvent = (event) => {
    setInput(event.target.value);
  }

  const clickEvent = () => {
    // e.preventDefault();    
    setItem((oldVal) => {
      return [...oldVal, input]
    })
    setInput("");
  }

  const del = (id) => {
    setItem((oldVal) => {
      return oldVal.filter((currEle, index) => {
        return index !== id;
      })
    })
  }
  return (
   <>
    <div className="main">
      <div className="center">
        <h1 className="heading">Todo List App</h1><br/>
        <input  type="text" onChange={inputEvent} placeholder="Enter item" value={input}/>&nbsp;&nbsp;
        <button onClick={clickEvent} >Add</button><br/>
        <ol>
          {
            item.map((val, index) => {
              return (
                <Todo
                  key={index}
                  id={index}
                  name={val}
                  onSelect={del}
                />
              )
            })
          }
        </ol>
      </div>
    </div>
   </>
  )
}

export default App