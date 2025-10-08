import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useTodos, useDispatch } from '../contexts/todosContext';


// Toast Context
import {useToast } from '../contexts/ToastContext';
// Toast Context

export default function Todo({todo, showDelete , showUpdate}){
  
    const toast = useToast();


    //const [todos] = useTodos();
    const [dispatch] = useDispatch();
    
  
    
    //----------- task comåleted --------//
    function handelCheckClick (){
         dispatch({
            type : "completed",
            payload : todo 
          })
    
    toast.showHideToast("updated successfully");
    }
     //----- task comåleted ------//

    //--------- handledelete task --------//
    function handelDeleteClick ()
    {
      showDelete(todo);
    }
    

    
    //---------- handledelete task ---------//


    //---------- handleUpdate task ---------//
      function handleUpdateClick (){
        showUpdate(todo);
      }
      

      
    //---------- handleUpdate task ---------//



    return(
        <>

          
        

     <Card sx={{ minWidth: 275, backgroundColor:"#283593", color:"#fff", marginTop:"20px" }}>
        <CardContent>
        <Grid container >
            <Grid size={8} >
            <Typography variant='h6' sx={{textDecoration: todo.isCompleted ? "line-through":""}}  gutterBottom >{todo.title}</Typography>             
            <Typography variant='h7' gutterBottom >{todo.details}</Typography>             
            </Grid>
            <Grid size={4} display="flex" justifyContent="space-around" alignItems="center" >

                {/* buttons Icons */}

               <IconButton 
                   style={{
                        color:todo.isCompleted ?"white": "#8bc348",
                        backgroundColor:todo.isCompleted ?"#8bc348": "white" ,
                        border:"solid #8bc348 3px"
                    }}
                    >
                    <CheckIcon 
                    onClick={handelCheckClick}
                    className='iconBtn'
                    />
                </IconButton>

                <IconButton
                   style={{
                    color:"#e64d0bff",
                    backgroundColor:"white",
                    border:"solid #e64d0bff 3px"
                    }}
                    >
                    <DeleteOutlinedIcon className='iconBtn'
                        onClick={handelDeleteClick}
                    />
                </IconButton>
                <IconButton 
                  style={
                    {
                      color:"#3830a7ff",
                      backgroundColor:"white",
                      border:"solid #3830a7ff 3px"
                      }}
                    >
                    <EditOutlinedIcon className='iconBtn'
                      onClick={handleUpdateClick}
                    />
                </IconButton>

                {/* buttons Icons */}

            </Grid>

      </Grid>  
        </CardContent>
      </Card>
      </>
    )
}