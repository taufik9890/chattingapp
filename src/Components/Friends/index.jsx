import React, { useEffect, useState } from "react";
import "./style.css";
import {
  getDatabase,
  onValue,
  push,
  ref,
  remove,
  set,
} from "firebase/database";
import { useSelector } from "react-redux";
import Propic from '../../assets/images/pro_pic.png'
const index = () => {
  const db = getDatabase();
  // const user = useSelector((users) => users.login.logins.loggedIn);
  const user = useSelector((state) => state.login?.loggedIn)

  const [frndlist, setFrndlist] = useState([]);
  useEffect(() => {
    const starCountRef = ref(db, "friends");
    onValue(starCountRef, (snapshot) => {
      let frndArr = [];
      snapshot.forEach((item) => {
        frndArr.push({ ...item.val(), id: item.key });
      });
      setFrndlist(frndArr);
    });
  }, []);

  const handleBlock = (item) => {
    if (user.uid == item.senderid) {
      set(push(ref(db, "block")), {
        block: item.recievername,
        blockid: item.recieverid,
        blockedby: item.sendername,
        blockedbyid: item.senderid,
      }).then(() => {
        remove(ref(db, "friends/" + item.id));
      });
    } else {
      set(push(ref(db, "block")), {
        block: item.sendername,
        blockid: item.senderid,
        blockedby: item.recievername,
        blockedbyid: item.recieverid,
      }).then(() => {
        remove(ref(db, "friends/" + item.id));
      });
    }
  };

  return (
    <div>
      <div className="friends">
        <div className="friend_header">
          <h3>Friends</h3>
        </div>
        <div className="friend_div">
          {/* shudhu recievername dile hobe na. tahole je accept korse tar id te shey nijeo friend er moddhe pore thakbe. Tai je login ase or id te dekhabo onnoder naam. Er jonno redux theke use selector chalabo. Tahole je login korse(user.uid) ar  item.senderid jodi same hoy tahole item.recievername dekhaba ar nahole item.sendername dekhaba. 
            2. unfriend pura id ta friendlist theke gayeb hoye 
            3. je block korse shudhu shei unblock korte parbe.  */}
          {frndlist.map((item, i) => (
            <div className="friend_wrapper" key={i}>
              <div className="friends_photo">
                <picture>
                  <img src={Propic} alt="" />
                </picture>
              </div>
              <div className="friend_name">
                <h3>
                  {user.uid == item.senderid
                    ? item.recievername
                    : item.sendername}
                </h3>
              </div>
              <div className="friend_btn">
                <button type="button">Unfriend</button>
                <button type="button" onClick={() => handleBlock(item)}>
                  Block
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default index;
