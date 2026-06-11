import React from 'react'

const Todo = (props) => {
  return (
    <>
        <div className="todo">
            <li>{props.name}</li>&nbsp;&nbsp;
            <buttton onClick={() => {
                return props.onSelect(props.id)
            }} >❌</buttton>

        </div>
    </>
  )
}

export default Todo