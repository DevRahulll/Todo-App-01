import React, { useEffect } from 'react'
import { useThemeStore } from '../../store/useThemeStore';
import CreateTodo from './CreateTodo';
import Todos from './Todos';
import { useTodoStore } from '../../store/useTodoStore';

const Dashboard = () => {
  const{theme}=useThemeStore();
  const {todos,loading,fetchTodos}=useTodoStore();

  useEffect(()=>{
    fetchTodos();
  },[])

  if(loading) return <h2 className={`flex items-center justify-center text-6xl ${theme==="dark"?"text-gray-200":"text-orange-500"}`}>HOLD ON!!!</h2>

  return (
    <div className={``}>
     {/* input for create todo and a add btn*/}
     <CreateTodo/>

     {/* fetch all todos with included a toggle completed and delete button */}
     {
      todos.map((todo)=>(
        <Todos 
        key={todo._id}
        id={todo._id}
        title={todo.title}
        description={todo.description}
        completed={todo.completed}
        />
      ))
     }
    </div>
  )
}

export default Dashboard;