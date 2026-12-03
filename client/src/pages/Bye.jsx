import { Link } from 'react-router-dom'

function Bye(){
    let goodBye = "Thanks for playing Wordle. Goodbye.\n";
    return (
        <div>
            <p>{goodBye}</p>
            <p><Link to="/register">Register</Link> or <Link to={"/login"}>Log In</Link> to save your progress.</p>
        </div>
    )
}

export default Bye;