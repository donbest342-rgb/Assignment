import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

export default function ButtonAppBar() {
  return (
    <Box sx={{ flexGrow: 1 , marginBottom: 2}}>
      <AppBar position="fixed" top='0' sx={{ bgcolor: 'brown' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           <Link to='/'>Home Page</Link> 
          </Typography>
          <Button color="inherit"> <Link to='/login' style={{
                color: "#ffffffff",
                fontWeight: 600,
                textDecoration: "none",
              }}>Login</Link> </Button>
          <Button color="inherit"> <Link to='/register' style={{
                color: "#ffffffff",
                fontWeight: 600,
                textDecoration: "none",
              }}>Register</Link> </Button>         
               <Button color="inherit"> <Link to='/users' style={{
                color: "#ffffffff",
                fontWeight: 600,
                textDecoration: "none",
              }}>Users</Link> </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
