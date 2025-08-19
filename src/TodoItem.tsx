import React from 'react'
import { todoType } from './appTypes'

type propTypes = {
    todo : todoType;
    deleteTask(nameToDelete:string):void;
};

const TodoItem = ({todo , deleteTask} : propTypes) => {
  return (
    <div className='card'>
        <div>
            <p>{todo.taskName}</p>
            <p>{todo.completeDate}</p>
            <button className='deleteButton' onClick={() => deleteTask(todo.taskName)}>Delete</button>
        </div>
    </div>
  )
}

export default TodoItem