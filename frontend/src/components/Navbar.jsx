
import {useContext} from 'react';
import { Link} from 'react-router-dom';
import { AuthContext} from '../context/AuthContext';

export default function Navbar(){
    const {logout} = useContext(AuthContext);

    return(
        <nav style={{padding: "10px",background: "#eee",marginBottom: "20px"}}>
            <Link to = "/">Dashboard</Link>
            <Link to = "/employees">Employees</Link>
            <Link to = "/teams">Teams</Link>
            <Link to = "/assign">Assign</Link>
            <Link to = "/logs">Logs</Link>
            <button onClick = {logout} style={{marginLeft: '20px'}}>Logout</button>
        </nav>
    );

}