import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function Notloggedinusers(){
    // const user = useSelector ((users)=>
    // users.login.logins.loggedIn
    // )
    const user = useSelector((state) => state.login?.loggedIn);
    // ekhane jodi user thake tahole navigate kore niye jaba to 
    return user ? <Navigate to='/'/> : <Outlet/>
}