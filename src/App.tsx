import React, { ChangeEvent, FC, useState } from 'react';
import { todoType } from './appTypes';
import './App.css';
import TodoItem from './TodoItem';

const App: FC = () => {
  const [task, setTask] = useState<string>('');
  const [completeDate, setCompleteDate] = useState<number>(0);
  const [todoList, setTodoList] = useState<todoType[]>([]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    if (event.target.name === 'task') {
      setTask(event.target.value);
    } else {
      setCompleteDate(Number(event.target.value));
    };
  };

  const handleAddTask = (): void => {
    const newTask = {
      taskName: task,
      completeDate: completeDate,
    };
    setTodoList([...todoList, newTask]);
    setTask('');
    setCompleteDate(0);
  };

  const deleteTask = (nameToDelete:string) : void => {
    setTodoList(todoList.filter((task) => {
      return task.taskName !== nameToDelete
    }));
  };
  return (
    <div className="App">
      <div className='main'>
        <input className='todoInput' type="text" value={task} placeholder='Enter your task...' name='task' onChange={handleChange} />
        <input className='todoInput' type="number" value={completeDate} placeholder='Complete date...' name='completeDate' onChange={handleChange} />
        <button className='todoInputButton' onClick={handleAddTask}>Add new task</button>
      </div>
      <div className='todoList'>
        {
          todoList.map((todo:todoType,index:number) => {
            return(
              <TodoItem key={index} todo={todo} deleteTask={deleteTask}/>
            )
          })
        }
      </div>
    </div>
  );
}

export default App;
