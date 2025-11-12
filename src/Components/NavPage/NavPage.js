import {  NavLink } from "react-router-dom";
import "./NavPage.css";

const NavPage = () => {
    return (
       <div className="navbar">
        <div>
            <NavLink to ='/' className="navlink"> HomePage</NavLink>
        </div>
        <div>
            <NavLink to ='/AboutPage' className="navlink"> AboutPage</NavLink>
        </div>
       </div>
    );
}

export default NavPage;