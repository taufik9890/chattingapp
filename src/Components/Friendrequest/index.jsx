import React, { useEffect, useState } from 'react'
import './style.css'
import { useSelector } from 'react-redux'
import { getDatabase, onValue, push, ref, remove, set } from 'firebase/database'
import Propic from '../../assets/images/pro_pic.png'

const index = () => {
    
  // const user = useSelector((users)=>users.login.Logins.loggedIn)
  const user = useSelector((state) => state.login?.loggedIn)
  const db = getDatabase();
  const [frndreq, setFrndreq] = useState([])


  
  useEffect (()=>{
    const starCountRef = ref(db, 'friendrequest');
    onValue(starCountRef, (snapshot) => {
      let reqArr = []
      snapshot.forEach((item)=>{
        if(item.val().recieverid == user.uid)
          reqArr.push({...item.val(), id: item.key})
      })
      setFrndreq(reqArr)

  });
  },[])


  const handleAccept = (data )=>{
    // console.log('asi');
    set(push(ref(db, 'friends')), {
      ...data, 
      
    }).then(()=>{
      remove(ref(db, 'friendrequest/' + data.id))
    });

  }



  return (
    <div>
        <div className="friendrequest">
        <div className="friendreq_header">
            <h3>Friend Request</h3>
        </div>
        <div className="friendreq_div">
          {
            frndreq.map((item,i)=>(
              <div className="friendreq_wrapper" key={i}>
            <div className="friendreq_img">
              <picture>
                <img src={Propic} alt="" />
              </picture>
            </div>
            <div className="friendreq_name">
              <h4>{item.sendername}</h4>
            </div>
            <div className="friendreq_btn">
              {/* handleAccept e shob item gula ke niye ashlam  */}
              <button type='button' onClick={()=>handleAccept(item)}>Accept</button>
              <button type='button'>Decline</button>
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
