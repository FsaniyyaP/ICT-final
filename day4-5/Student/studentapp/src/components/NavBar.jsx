import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
          <AppBar>
              <Toolbar>
                  <h2>StudentApp</h2>&nbsp;&nbsp;
                  <Link to="/ad">
                  <Button variant="contained">Add</Button> 
                  </Link>  &nbsp;&nbsp;
                  <Link to="/vi">
                      <Button variant="contained">View</Button></Link>
              </Toolbar>
          </AppBar>
          <br /><br /><br />
    </div>
  )
}

export default NavBar
