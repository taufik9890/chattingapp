import React, { useEffect, useState } from 'react'
// import { FaPlus } from 'react-icons/fa';
import './style.css'
import { getDatabase, ref, onValue, set, push } from "firebase/database";
import { useSelector } from 'react-redux';
import Propicpng from '../../assets/images/pro_pic.png'
import { AiOutlineSearch } from 'react-icons/ai';

const index = () => {
    const [userlists, setuserlists] = useState([])
    const db = getDatabase();
    // const user = useSelector((users)=>users.login.Logins.loggedIn)
    const user = useSelector((state) => state.login?.loggedIn)

    
    useEffect(()=>{
        const starCountRef = ref(db, 'users');
onValue(starCountRef, (snapshot) => {
    const userarr = [];
    snapshot.forEach((userlists)=>{
        if(user.uid != userlists.key){
            userarr.push({  ...userlists.val(),  id: userlists.key})
        }
    });
    setuserlists(userarr)
});
    },[])


    const handleSendRequest = (item)=>{
        set(push(ref(db, 'friendrequest')), {
            sendername: user.displayName,
            senderid: user.uid,
            recievername: item.username,
            recieverid: item.id,
          });
    }

    
    useEffect(()=>{
        const starCountRef = ref(db, 'friendrequest');
        onValue(starCountRef, (snapshot) => {
            let reqArr = []
            snapshot.forEach((item)=>{
                reqArr.push(item.val().recieverid + item.val().senderid)
            })
            setFrndreq(reqArr)

        });

    },[])
    const [frndreq, setFrndreq] = useState([])
    // console.log(frndreq);


    // userlists button difference 
    useEffect(()=>{
        const starCountRef = ref(db, 'friends');
        onValue(starCountRef, (snapshot) => {
            let frndArr = []
            snapshot.forEach((item)=>{
                frndArr.push(item.val().recieverid + item.val().senderid)
            })
            setFrndlist(frndArr)
      
        });
    },[])
    const [frndlist, setFrndlist] = useState([])

    
    const [filteruser, setFilteruser] = useState([])


    const handleSearch = (e)=>{
        let nameArr = []
        if (e.target.value.length == 0){
            setFilteruser([])
        }
        userlists.filter((item)=>{
            console.log(item);
            if (item.username.toLowerCase().includes(e.target.value.toLowerCase())){
                nameArr.push(item)
                setFilteruser(nameArr)

            }
        })
    }


  return (
    <div>
         <div className="userlist">
        <div className="userlisthead">
            <h3>User List</h3>
        </div>
        <div className="search_wrapper">
        <div className='search_icons'><AiOutlineSearch/></div>
        <div className='search_fields'>
            <input onChange={handleSearch} type="text" placeholder='Search here...' />
        </div>


    </div>

   
        {
        // userlist.map((item,i)=>{
<div className="userlist_div">
   
    {  filteruser.length > 0 ?    
        filteruser.map((item,i)=>(
     <div key={i}  className="userlist_wrapper">
             <div className="userlist_img">
                 <picture>
                     <img src={Propicpng} alt="" />
                 </picture>
             </div>
             <div className="userlist_name">
             {/* {item.username} */}
                 <h3>{item.username}</h3>
             </div>
             <div className="userlist_btn">
                 {/* <FaPlus/> */}
                 {/* userlist er button e 3 ta option thakbe. (send request, cancel request ebong friends) er option thaka lagbe. Jodi Frndlist e item.id + user.uid thake tahole friends hoise dekhe btn e friends dekhabe. Ar jodi friend na thake tahole send request othoba cancel request e thakbe. Jokhon Frndreq e user.uid + item.id thakbe tokhon bujha gese je frndreq pathaise? Jar jonno frndreq pathaise dekhe cancel request button dekhabe. Ar jodi request na pathay tahole send request er button thakbe. Ar slash (/) er karone kaaj kore nai karon userlist or friendlist e toh just ekta friend thakbe na. Tai bhitore jawar proyojon nai. SLash ta tokhon use korbo jokhon folder er bhitore specific kichu niye kaaj korbo. Ar use korbo na jokhon whole folder er kaaj cholbe */}
                 {/* {
                     frndreq.includes(item.id + user.uid) || frndreq.includes(user.uid + item.id ) ? <button type='button' onClick={()=>{handleSendRequest(item)}}>cancel request</button> :
                     <button type='button' onClick={()=>{handleSendRequest(item)}}>send request</button>
     
                 } */}
                 {
                     frndlist.includes(item.id + user.uid) || frndlist.includes(user.uid + item.id) ? (<button type='button' disabled>Friends</button>) : frndreq.includes(item.id + user.uid) || frndreq.includes(user.uid + item.id)? (<button type='button' disabled>Cancel Request</button> ) :(<button onClick={()=>{handleSendRequest(item)}} type='button' >Send Request</button>)
                 }
                 
             </div>
         </div>
              
         // console.log(item.username);
         )) :
   userlists.map((item,i)=>(
    <div key={i}  className="userlist_wrapper">
            <div className="userlist_img">
                <picture>
                    <img src={Propicpng} alt="" />
                </picture>
            </div>
            <div className="userlist_name">
            {/* {item.username} */}
                <h3>{item.username}</h3>
            </div>
            <div className="userlist_btn">
                {/* <FaPlus/> */}
                {/* userlist er button e 3 ta option thakbe. (send request, cancel request ebong friends) er option thaka lagbe. Jodi Frndlist e item.id + user.uid thake tahole friends hoise dekhe btn e friends dekhabe. Ar jodi friend na thake tahole send request othoba cancel request e thakbe. Jokhon Frndreq e user.uid + item.id thakbe tokhon bujha gese je frndreq pathaise? Jar jonno frndreq pathaise dekhe cancel request button dekhabe. Ar jodi request na pathay tahole send request er button thakbe. Ar slash (/) er karone kaaj kore nai karon userlist or friendlist e toh just ekta friend thakbe na. Tai bhitore jawar proyojon nai. SLash ta tokhon use korbo jokhon folder er bhitore specific kichu niye kaaj korbo. Ar use korbo na jokhon whole folder er kaaj cholbe */}
                {/* {
                    frndreq.includes(item.id + user.uid) || frndreq.includes(user.uid + item.id ) ? <button type='button' onClick={()=>{handleSendRequest(item)}}>cancel request</button> :
                    <button type='button' onClick={()=>{handleSendRequest(item)}}>send request</button>
    
                } */}
                {
                    frndlist.includes(item.id + user.uid) || frndlist.includes(user.uid + item.id) ? (<button type='button' disabled>Friends</button>) : frndreq.includes(item.id + user.uid) || frndreq.includes(user.uid + item.id)? (<button type='button' disabled>Cancel Request</button> ) :(<button onClick={()=>{handleSendRequest(item)}} type='button' >Send Request</button>)
                }
                
            </div>
        </div>
             
        // console.log(item.username);
        ))
    }
   





{/* js er code html e show korte hoile () e dite hoy ar nahole return kora lage  */}
        </div>
        // })
        }
    </div>
      
    </div>
  )
}

export default index
