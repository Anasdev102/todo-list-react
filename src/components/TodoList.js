import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {  useEffect, useMemo } from 'react';

// import dialog

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';


// import dialog

// Components
import Todo from './Todo';


// Others 
import { useState} from 'react';
import {v4 as uuid} from 'uuid';
import { useToast} from '../contexts/ToastContext';






//import { TodosContext, useTodos } from '../contexts/todosContext';
import { useTodos } from '../contexts/todosContext';
import { useDispatch } from '../contexts/todosContext';
export default function TodoList() {
  
  //const [todos, dispatch] = useReducer(todosReducer, []);
  const [todos] = useTodos();
  const [dispatch] = useDispatch();

  const toast = useToast();

  const [showDeleteDialog, setShowDeletDialog] = useState(false);
  const  [showUpdateDialog, setShowUpdateDailog] = useState(false);

  const [titleInput, setTitleInput] = useState("");
  const [displayTodos, setDisplayTodos] = useState("all");

  

  


  useEffect(()=>{
    dispatch({
      type : "storage"
    })
  },[])

  //handlers
  // handlers for action delete
const [selectTodo, setSelectTodo] = useState({ title: '', details: '', id: null });

    function  openDeleteDialog (todo){
      setSelectTodo(todo)
      setShowDeletDialog(true);
    }
    function handleDeleteDialogClose ()
      {
        setShowDeletDialog(false);
      }

      function handleDeleteConfirm (){
        dispatch({
        type:"deleted",
        payload: {
          id : selectTodo.id
        }
      });
        setShowDeletDialog(false);
        toast.showHideToast("deleted successfully")
      }
      // handlers for action delete

      // handlers for action updete
      
      function  openUpdateDialog (todo){
      setSelectTodo(todo);
      setShowUpdateDailog(true);
    }
      function handleUpdateClose (){
        setShowUpdateDailog(false)
      }

      function handleUpdateConfirm (){
        dispatch({
          type: "updated",
          payload :{
            title : selectTodo.title,
            details : selectTodo.details,
            id : selectTodo.id,
          }
        })

        setShowUpdateDailog(false);
        toast.showHideToast("updated successfully")

      }

      // handlers for action updete

    //handlers

  // filteration arrays
  

  const completedTodos = useMemo (()=>{
    return todos.filter((t)=>{
      return t.isCompleted;
    });
  }, [todos])

  const inCompletedTodos =useMemo(()=>{
      return todos.filter((t)=>{
      return t.isCompleted === false;
    })
  },[todos])
  
  let todosToBeRendered = todos
  if (displayTodos === "completed") {
  todosToBeRendered = completedTodos;
} else if (displayTodos === "incompleted") {
  todosToBeRendered = inCompletedTodos;
} else {
  todosToBeRendered = todos;
}
 
  // filteration arrays

  const todo = todosToBeRendered.map((t)=>{
    return (
      <Todo key={t.id} todo={t} showDelete={openDeleteDialog} showUpdate={openUpdateDialog} />
    )
  })

 function handelAddClick(){
  dispatch({
    type:"added",
    payload: {
      title : titleInput
    }
  });

  setTitleInput("")
  toast.showHideToast("adding successfully")
 }


  return (
      <>
      {/* UPDATE DAILOG */}
          <Dialog
          onClose={handleUpdateClose}
          open={showUpdateDialog}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">
            Update task
          </DialogTitle>
          <DialogContent>

            <form  id="subscription-form">
              <TextField
                value={selectTodo.title}
                autoFocus
                required
                margin="dense"
                id="name"
                label="title of task"
                fullWidth
                variant="standard"
                onChange={(e) => {
                  setSelectTodo({ ...selectTodo, title: e.target.value });
                }}
              />
              <TextField
               sx={{marginTop:"15 px"}}
               value={selectTodo.details}
                autoFocus
                required
                margin="dense"
                id="name"
                label="details"
                fullWidth
                variant="standard"
                onChange={(e) => {
      setSelectTodo({ ...selectTodo, details: e.target.value });
    }}
              />
            </form>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleUpdateClose} > close</Button>
            <Button onClick={handleUpdateConfirm} autoFocus>
              update
            </Button>
          </DialogActions>
          </Dialog>
        {/* UPDATE DAILOG */}
        {/* DELETE DAILOG */}
          <Dialog
          onClose={handleDeleteDialogClose}
          open={showDeleteDialog}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">
            Are you sure you want to delete this task?
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              You cannot undo the deletion once it is completed
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleDeleteDialogClose} > close</Button>
            <Button onClick={handleDeleteConfirm}  autoFocus>
              delete
            </Button>
          </DialogActions>
          </Dialog>
        {/* DELETE DAILOG */}
      
      <Container maxWidth="md" >
      <Card sx={{ minWidth: 275 }} style={{ maxHeight: "80vh", overflow:"scroll"}}>
        <CardContent>
          <Typography variant='h4' gutterBottom >My tasks</Typography>
          <Divider />

          {/* Filter Buttons */}
        
        <ToggleButtonGroup
          style={{marginTop:"30px"}}
          value={displayTodos}
          onChange={(e)=>{setDisplayTodos(e.target.value)}}
          exclusive
        >
          <ToggleButton value="all" >
            All
          </ToggleButton>
          <ToggleButton value="completed"  >
            Completed
          </ToggleButton>
          <ToggleButton value="incompleted"  >
            incomplete
          </ToggleButton>
      </ToggleButtonGroup>



          {/* Filter Buttons */}

          {/* All Todos */}

          {todo}

          {/* Add Todo */}
         
            <Grid container spacing={2} sx={{marginTop:"20px"}}>

              <Grid size={8}>
                <TextField onChange={(e)=>{
                  setTitleInput(e.target.value)
                }}
                value={titleInput}
                 sx={{width:"100%"}} id="outlined-basic" label="Title Of Task" variant="outlined" />
              </Grid>

              <Grid size={4}>
                <Button onClick={()=>{
                  handelAddClick()
                }}  
                sx={{width:"100%", height:"100%"}}
                 variant="contained"
                 color='primary'
                 disabled={titleInput.length ===0}
                 >Add</Button>

                 
              </Grid>

           </Grid>
         
        {/* Add Todo */}

          
        </CardContent>
      </Card>
    </Container>
      
      </>
 
   
  );
}

