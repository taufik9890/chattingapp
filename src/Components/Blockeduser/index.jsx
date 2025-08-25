import React, { useEffect, useState } from 'react'
import './style.css'
import { getDatabase, onValue, push, ref, remove, set } from 'firebase/database';
import { useSelector } from 'react-redux';
import Propicpng from '../../assets/images/pro_pic.png'


const index = () => {
    const db = getDatabase();
  // const user = useSelector((users)=>users.login.logins.loggedIn)
  const user = useSelector((state) => state.login?.loggedIn)

  
  const [blockUser, setBlockuser] = useState([])
  useEffect(()=>{
    const starCountRef = ref(db, 'block');
    onValue(starCountRef, (snapshot) => {
      // console.log(snapshot.val());
      let blockArr = []
      snapshot.forEach((item)=>{
        if(item.val().blockedbyid == user.uid){
          // blockArr.push({...item.val(), id: item.key})
          blockArr.push({
            id: item.key,
            block: item.val().block,
            blockid: item.val().blockid

          })

        }
        else{
          blockArr.push({
            id: item.key,
            blockedby: item.val().blockedby,
            blockedbyid: item.val().blockedbyid

          })

        }
        
        
      })
      console.log(blockArr);
      setBlockuser(blockArr);
    });
  },[])
  console.log(blockUser); 


  const handleUnblock =(item)=>{
    set(push(ref(db, 'friends')),{
      sendername: item.block,
      senderid: item.blockid,
      recieverid: user.uid,
      recievername: user.displayName
    }).then(()=>{
      remove(ref(db, 'block/' + item.id))
    })
  }




  return (
    <div>
        
    <div className="blockeduser">
      <div className="blockeduser_header">
        <h3>Blocked Users</h3>
      </div>
      
      <div className="blockeduser_div">
      {
        blockUser.map((item,i)=>{
          return(
<div className="blockeduser_wrapper" key={i} >
                    <div className="blockeduser_photo">
                        <picture>
                            <img src={Propicpng} alt="" />
                        </picture>
                    </div>
                    <div className="blockeduser_name">
                        <h3>{item.block}</h3>
                        <h3>{item.blockedby}</h3>
                    </div>
                     {/* Ekhane dekhacche blockedbyid jodi na thake tahole unblock er option dekhaba. Mane je block khaise o jodi blocked obosthay thake taholei unblock er option diye hobe  */}
                    
                      {
                        !item.blockedbyid && <div className="blockeduser_btn"> <button type='button' onClick={()=>handleUnblock(item)}  >Unblock</button> 
                        </div> 
                      }
                        
                    </div>
                    )
        
      })
      }
      
       
      </div>
        
    </div>
      
      
    </div>
  )
}

export default index
