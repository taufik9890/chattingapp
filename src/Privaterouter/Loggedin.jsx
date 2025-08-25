import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import Login from "../pages/Login";

export default function Loggedinusers(){
    // const user = useSelector ((users)=> users.login.logins.loggedIn )
    const user = useSelector((state) => state.login?.loggedIn);
    // ekhane jodi user thake tahole navigate kore niye jaba to 
    return user ? <Outlet/> :  <Login/>
}