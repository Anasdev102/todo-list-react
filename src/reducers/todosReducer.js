
import {v4 as uuid} from 'uuid';


export function todosReducer (currentTodos, action){
 

    switch(action.type){
        case "added":{
            const newTodo = {
                id: uuid(),
                title: action.payload.title,
                details: "",
                isCompleted: false,
            }
            const updatedTodos = [...currentTodos,newTodo ];
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;
            
        }
        case "deleted" :{
            const newTodos = currentTodos.filter((t)=>{
                return t.id !== action.payload.id;
            });
            localStorage.setItem("todos", JSON.stringify(newTodos));
            return newTodos
            
               
        }
        case "updated" :{
            const updatedTodos = currentTodos.map((t)=>{
                if(t.id === action.payload.id){
                return {...t, title:action.payload.title , details:action.payload.details };
                }else{
                return t;
                }
            })
            
            localStorage.setItem("todos", JSON.stringify(updatedTodos))
            return updatedTodos
            
        }
        case "storage" : {
            const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
            return storageTodos;
        }
        case "completed" : {
            const updatedTods = currentTodos.map((t)=>{
            if (t.id === action.payload.id){

                return { ...t, isCompleted: !t.isCompleted };
            }
            return t;
            })
            localStorage.setItem("todos", JSON.stringify(updatedTods));
            return updatedTods;
        }
            default: {
            throw Error("Uknown action" + action.type)
        }
    }
    return [];
}