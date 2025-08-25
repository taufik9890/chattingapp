import React from 'react'
import Sidebaricon from './Sidebaricon'
import { useDispatch, useSelector } from 'react-redux';
import { MdOutlineLogout } from 'react-icons/md';
import { AiOutlineCloudUpload } from 'react-icons/ai';
import './style.css'
import { Loginusers } from '../../features/Slice/LoginSlice';
import { useNavigate } from 'react-router-dom';
import { getAuth, signOut } from "firebase/auth";
import Popup from '../Modal';


const index = () => {
    
const [open, setOpen] = React.useState(false);
const handleClose = () => setOpen(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    // const users = useSelector((user)=>user.login.Logins.loggedIn)
    const users = useSelector((state) => state.login?.loggedIn)
    const auth = getAuth();
    const handlelogout = ()=>{
        signOut(auth).then(()=>{
            localStorage.removeItem('users')
        dispatch(Loginusers(null))
        navigate('/')
        }).catch((error)=>{
            console.log(error.message);
        })
        

    }
    const handleOpen =()=>{
        setOpen(true)
    }
  return (
    <div>
      <div className='sidebar'>
        <div className="sidebar_wrappers">

<div className="profile_head">
<div className="profile_picture" onClick={handleOpen}>
                <picture>
                    <img src={users.photoURL} alt="" />
                </picture>
                <div className="overlay">
                    <AiOutlineCloudUpload/>
                </div>
            </div>
            <div className="username">
                <h4>{users.displayName}</h4>
                </div>
</div>
            

            <div className="other_pages">
                <Sidebaricon/>
            </div>
            <div className="logout" onClick={handlelogout}>
                <MdOutlineLogout/>
            </div>
        </div>
        
    </div>
    <Popup open={open} setOpen={setOpen}/>
    </div>
  )
}

export default index
