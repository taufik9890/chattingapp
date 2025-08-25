import React from 'react'
import './style.css'
import { Grid } from '@mui/material'
import Msggrp from '../../Components/Msggrp'
import Friends from '../../Components/Friends'
import Chatting from '../../Components/chatting'


const index = () => {

  return (
    <div>
      <Grid container justifyContent='space-between'  marginTop={2} >
        <Grid item size={{xs:4}} className='msg_items'>
          <Msggrp/> 
          <Friends/>
          
        </Grid>
        <Grid item  size={{xs:4}}>
          <Chatting/>

        </Grid>
      </Grid>
    </div>
  )
}

export default index
