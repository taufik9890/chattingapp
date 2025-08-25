import React, { useEffect, useState } from 'react'
import './style.css'
import { getDatabase, onValue, push, ref, remove, set } from 'firebase/database';
import { useSelector } from 'react-redux';
import Alert from '@mui/material/Alert';
import Grouplist1 from '../../assets/images/grouplist1.png'

const index = () => {
    
const db = getDatabase();

// const user = useSelector((users)=>users.login.Logins.loggedIn)
const user = useSelector((state) => state.login?.loggedIn)

const [mygrouplist, setMygrouplist] = useState([])


useEffect(()=>{
        const starCountRef = ref(db, 'groups');
        onValue(starCountRef, (snapshot) => {
            let grpArr = [];
            snapshot.forEach((item)=>{
                if(item.val().adminid == user.uid){
                    grpArr.push({...item.val(), id: item.key})
                }
            })
            setMygrouplist(grpArr)
            // console.log(mygrouplist);


      });
    },[])

    
const [show, setShow] = useState(false)
const [grpreqlist, setGrpreqlist] = useState([])

const handlereqshow =(gitem)=>{
    setShow(true)
    const starCountRef = ref(db, 'groupjoinreq');
    onValue(starCountRef, (snapshot) => {
        let grpreqArr = [];
        snapshot.forEach((item)=>{
            if(item.val().adminid == user.uid && item.val().groupid == gitem.id){
                grpreqArr.push({...item.val(), id: item.key})
            }
        })
        setGrpreqlist(grpreqArr)


  });
    
}


const handleAcceptgrp = (item)=>{
    set(push(ref(db, 'groupmembers')),{
        adminid: item.adminid,
        groupid: item.id,
        userid: item.userid,
        adminname: item.adminname,
        groupname: item.groupname,
        username: item.username

        }).then(()=>{
            remove(ref(db, 'groupjoinreq/' + item.id))
        })
}



const [membershow, setMembershow] = useState(false)
const [grpmember, setGrpmember] = useState([])
const handlemembershow = (grpmemshow)=>{
    setMembershow(true)
    const starCountRef = ref(db, 'groupmembers');
    onValue(starCountRef, (snapshot) => {
        let memberArr = [];
        snapshot.forEach((item)=>{
            if(user.uid == grpmemshow.adminid && grpmemshow.id == item.val().groupid){
                memberArr.push({...item.val(), id: item.key})
            }
        })
        setGrpmember(memberArr)


  });

  console.log(grpmember);

}
  return (
    <div>
        <div className="group">
        <div className="group_header">
            <h3>My Groups</h3>
        </div>
        <div className="group_div">
            {
                        show && <button onClick={()=>setShow(false)} type='button'>go back</button>
                    }
                    {
                        membershow && <button onClick={()=>setMembershow(false)}>go back</button>
                    }
            {mygrouplist.length == 0 ? <Alert severity="error">No groups created yet!</Alert> : show ? grpreqlist.length == 0 ? <Alert severity="error">No group request yet!</Alert> : grpreqlist.map((item, i)=>(
                <div className="group_wrapper" key={i}>
                <div className="group_images">
                    <picture>
                        <img src={Grouplist1} alt="" />
                    </picture>
                    
                </div>
                <div className="group_name">
                    <h3>{item.username}</h3>
                </div>
             <div className="group_btn">
                    <button type='button' onClick={()=>handleAcceptgrp(item)}>Accept</button>
                    <button type='button'>Reject</button>
                </div> 
            </div>
            )) : membershow ? grpmember.map((item,i)=>(
                <div className="group_wrapper" key={i}>
                <div className="group_images">
                    <picture>
                        <img src={Grouplist1} alt="" />
                    </picture>
                    
                </div>
                <div className="group_name">
                    <h3>{item.username}</h3>
                </div>
            </div>
            )) :  mygrouplist.map((item, i)=>(
                    <div className="group_wrapper" key={i}>
                <div className="group_images">
                    <picture>
                        <img src={Grouplist1} alt="" />
                    </picture>
                    
                </div>
                <div className="group_name">
                    <h3>{item.groupname}</h3>
                    <h5>{item.grouptag}</h5>
                    <span>Admin: {item.adminname}</span>
                </div>
             <div className="group_btn">
                    <button type='button' onClick={()=>handlemembershow(item)}>Info</button>
                    <button type='button' onClick={()=>handlereqshow(item)}>Request</button>
                </div> 
            </div>
                ))
               

            }
            
           

        </div>
    </div>
      
    </div>
  )
}

export default index
