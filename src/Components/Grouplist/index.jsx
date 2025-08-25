import React, { useEffect, useState } from 'react'
import './style.css'
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { getDatabase, onValue, push, ref, set } from 'firebase/database';
import { useSelector } from 'react-redux';
import Alert from '@mui/material/Alert';
import Grouplist1 from '../../assets/images/grouplist1.png'


const index = () => {
    
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const db = getDatabase();
    
  // const user = useSelector((users)=>users.login.Logins.loggedIn)
  const user = useSelector((state) => state.login?.loggedIn)
  

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
      };

      const [groupname, setGroupname] = useState('')
     const [grouptag, setGrouptag] = useState('')
      


      const handlecreate =()=>{
        set(push(ref(db, 'groups')),{
          groupname: groupname,
          grouptag: grouptag,
          adminname: user.displayName,
          adminid: user.uid


          }).then(()=>{
            setOpen(false)
          })
      }


      

      const[randomgrp, setRandomgrp] = useState([])




      useEffect(()=>{
        const starCountRef = ref(db, 'groups');
        onValue(starCountRef, (snapshot) => {
            let grplistArr = [];
            snapshot.forEach((item)=>{
                if(item.val().adminid != user.uid){
                    grplistArr.push({...item.val(), id: item.key})
                }
            })
            setRandomgrp(grplistArr) 
            // console.log(randomgrp);
// console.log(snapshot);

      });
    },[])


    

    const handlejoingrp = (item) =>{
      set(push(ref(db, 'groupjoinreq')),{
        groupid: item.id,
        groupname: item.groupname,
        grouptag: item.grouptag,
        adminid: item.adminid,
        adminname: item.adminname,
        userid: user.uid,
        username: user.displayName 

        }).then(()=>{
          setOpen(false)
        })
    }






  return (
    <>
    <div className="grouplist">
        <div className="grouplist_header">
            <h4>Group list</h4>
            <div className="grouplist_btn">
                <button onClick={handleOpen}>Create Group</button>
                <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Create New Group
          </Typography>
          
      <TextField onChange={(e)=>setGroupname(e.target.value)} className='grp_inputs' id="outlined-basic" label="Group Name" variant="outlined" fullWidth />
      <TextField onChange={(e)=>setGrouptag(e.target.value)} className='grp_inputs' id="outlined-basic" label="Group Tagline" variant="outlined" fullWidth />
        <Button className='create_btn' onClick={handlecreate}>Create New Group</Button>
        </Box>
      </Modal>
                
            </div>
        </div>
        <div className="grouplist_div">
          { randomgrp.length == 0 ? <Alert severity="error">No groups created yet!</Alert> : 
            randomgrp.map((item, i)=>(
              <div className="grouplist_wrapper" key={i}>
                <div className="grouplist_images">
                    <picture>
                        <img src={Grouplist1} alt="" />
                    </picture>
                </div>
                <div className="grouplist_name">
                    <h3>{item.groupname}</h3>
                    <span>Admin: {item.adminname}</span>
                    <h6>{item.grouptag}</h6>
                <div className="grouplist_btn">
                    <button onClick={()=>handlejoingrp(item)} type='button'>Join</button>
                </div>
                </div>
            </div>

            ))
          }


            

        </div>

    </div>
      
      
    </>
  )
}

export default index
