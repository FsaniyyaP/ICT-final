import React, { useState,useEffect } from 'react'
import { Button, TextField } from '@mui/material'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'
const Login = () => {
  var [data, setData] = useState({ name: "", age: "", department: "", year: "" })
  var navigate = useNavigate()
  var location = useLocation()
  console.log(location.state)
  const handleinput = ((e) => {
    setData({ ...data, [e.target.name]: e.target.value })
    console.log(data)
  })
  const handlelogin = (() => {
    if (location.state != null) {
      //update
      axios.put("http://localhost:3000/update/" + location.state.val._id, data)
        .then((res) => {
          alert(res.data)
          navigate("/vi")
        })
    }
    else {
      //add
      axios.post("http://localhost:3000/add/", data)
        .then((res) => {
          alert(res.data)
          navigate("/vi")
        })
    }
  })
    useEffect(() => {
      if (location.state != null) {
        setData({
          ...data,
          name: location.state.val.name,
          age: location.state.val.age,
          department: location.state.val.department,
          year: location.state.val.year,
        })
      }

    }, [])


    return (
      <div>
        <h2>Student Login</h2>
        <TextField id="outlined-basic" label="Name" variant="outlined"
          name="name" value={data.name} onChange={handleinput} /><br /><br />
        <TextField id="outlined-basic" label="Age" variant="outlined"
          name="age" value={data.age} onChange={handleinput} /><br /><br />
        <TextField id="outlined-basic" label="Department" variant="outlined"
          name="department" value={data.department} onChange={handleinput} /><br /><br />
        <TextField id="outlined-basic" label="Year" variant="outlined"
          name="year" value={data.year} onChange={handleinput} /><br /><br />
        <Button variant="contained" onClick={handlelogin}>Login</Button>



      
      </div>
    )
  }

export default Login