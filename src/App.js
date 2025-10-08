
import './App.css';
import TodoList from './components/TodoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { TodosContext } from './contexts/todosContext';
import { useState } from 'react';   
import MySnackbar from './components/MySnackBar';
import { ToastProvider } from './contexts/ToastContext';
import TodosProvider from './contexts/todosContext';


const theme = createTheme({
  typography: {
    fontFamily: [
      "I"
    ]
  },
  palette: {
    primary:{
      main: "#004d40"
    }
  }
});

function App() {
    const [todos, setTodos] = useState([]);



  return (
    
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <ToastProvider>
          <div className="App" 
            style={
              {
                display:"flex",
                justifyContent:"center",
                alignItems:"center",
                height:"100vh",
                backgroundColor:"#191b1f",
              }
              }>

                
           
                  <TodoList />
            
        
          </div>
        </ToastProvider>
      </TodosProvider>
      

    </ThemeProvider>
  );
}

export default App;
