
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Rootlayout from "./Layout";
import Forget from "./pages/Forgetpassword";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Loggedinusers from "./Privaterouter/Loggedin";
import Notloggedinusers from "./Privaterouter/Notloggedin";
import Message from "./pages/Message";



function App() {
  const router = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route element={<Loggedinusers/>}>
        <Route element={<Rootlayout/>}>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/message" element={<Message/>}></Route>
        </Route>

      </Route>
      <Route element={<Notloggedinusers/>}>
        <Route path="/registration" element={<Registration/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/forgetpassword" element={<Forget/>}></Route>
        

      </Route>

    </Route>

  ))

  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
