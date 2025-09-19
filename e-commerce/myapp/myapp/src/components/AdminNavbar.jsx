import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const AdminNavbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ fontWeight: "bold", cursor: "pointer" }}
        >
          JASS
        </Typography>
            <Link to='/addproduct'>
        <Button variant='contained'>Add</Button>
        </Link> &nbsp; &nbsp;
        <Link to='/viewproduct'>
        <Button variant='contained'>View</Button>
        </Link>&nbsp; &nbsp;
        <Link to='/login'>
        <Button variant='contained'>LogOut</Button>
        </Link>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default AdminNavbar
