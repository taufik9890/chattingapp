import React from 'react'
import Grid from '@mui/material/Grid';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Components/Sidebar';
import './style.css'


const Rootlayout = () => {
  return (
    <div>
      <Grid container>
        <Grid size={{xs:1}} >
          <Sidebar/>
        </Grid>
        <Grid size={{xs:11}}>
          <Outlet/>
        </Grid>
      </Grid>
    </div>
  )
}

export default Rootlayout
