import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

import { 
  AppBar, 
  Box, 
  Drawer, 
  Toolbar,
  Typography,
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Divider
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import HomeIcon from '@mui/icons-material/Home';
import MovieIcon from '@mui/icons-material/Movie';
import InfoIcon from '@mui/icons-material/Info';


function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const navigate = useNavigate();

  const navigateTo = (route: string) => {
    navigate(route); 
  };

  const navItems = [
    { text: 'Inicio', path: '/' },
    { text: 'Peliculas', path: '/peliculas' },
    { text: 'About', path: '/about' }
  ]

    const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <Typography variant="h6" component="div" className='main-title' sx={{ flexGrow: 1, textAlign: 'center', padding: '16px' }}>
        PELICUL-APP
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton onClick={() => navigateTo(item.path)}>
              <ListItemIcon sx={{color: "#e2fc20"}}>
                {item.text === 'Inicio' ? <HomeIcon /> : item.text === 'Peliculas' ? <MovieIcon /> : <InfoIcon />}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

    </Box>
  );

  return (
    <AppBar position="static" style={{ backgroundColor: '#1B1F2D' }}>
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={toggleDrawer(true)}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" className='main-title' sx={{ flexGrow: 1 }}>
          PELICUL-APP
        </Typography>
        
      </Toolbar>
        <Drawer 
          open={open} 
          onClose={toggleDrawer(false)} 
          slotProps={{
            paper: {
              sx: {
                backgroundColor: '#1B1F2D',
                color: '#f1f1f1'
              }
            }
          }}
        >
          {DrawerList}
        </Drawer>
    </AppBar>
  );
}

export default Navbar;