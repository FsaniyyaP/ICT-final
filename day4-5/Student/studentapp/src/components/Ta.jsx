import { TableCell,Table,TableBody,TableContainer,TableHead,TableRow,Button} from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Ta = () => {
    var [student, setStudent] = useState([])
    var navigate = useNavigate()

    axios.get("http://localhost:3000/view")

        .then((res) => {
            console.log(res.data)
            setStudent(res.data)
        })
const handledelete = (id) => {
    console.log(id)
    axios.delete("http://localhost:3000/rem/"+id)
        .then((res) => {
            alert(res.data)
        })
}
const handleupdate = (val) => {
    navigate("/ad",{state:{val}})
    
    
    
}



  return (
    <div>
          <TableContainer />
          <Table>
              <TableHead>
                  <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Age</TableCell>
                      <TableCell>Dept</TableCell>
                      <TableCell>Year</TableCell>
                          
                  </TableRow>
              </TableHead>
              <TableBody>
                  {student.map((val) => {
                      return (
                        
                 
                  <TableRow>
                              <TableCell>{val.name} </TableCell>
                              <TableCell>{val.age}</TableCell>
                              <TableCell>{val.department}</TableCell>
                              <TableCell>{val.year}</TableCell>

                              <Button onClick={() => { handledelete(val._id) }}>DELETE</Button>
                              <Button onClick={() => { handleupdate(val) }}>UPDATE</Button>
                              
                              

                          </TableRow>
                      )
                  })}
              </TableBody>   
          </Table>
           
    </div>
  )
}

export default Ta
