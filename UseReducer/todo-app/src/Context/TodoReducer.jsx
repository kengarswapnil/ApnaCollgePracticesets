import React from 'react'

export const initalToDo = { todos: [] }

export const TodoReducer = (state, action) => {
  switch (action.type) {
     case "ADD":{
      return {
        todos:[
          ...state.todos,
          {
            id:Date.now(),
            text:action.text,
            completed:false

          }
        ]
      }
     }

     case "DELETE_TODO":{
         return{
           todos:state.todos.filter(todo => todo.id !== action.id)
         }
     }

     case "TOGGLE_TODO": {
        return{
          todos:state.todos.map(todo =>
            todo.id  === action.id ? {...todo,completed:!todos.completed}:todo
          )
        }
     }

     default :
         return state
  }
}

 
