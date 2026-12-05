import { useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"

const server_url = "http://localhost:3000"



function Login(){
    const navigate = useNavigate();
    const location = useLocation();

    async function handleSubmit(event){
    event.preventDefault();

    const userObj = Object.fromEntries(new FormData(event.target).entries());
    const url = `${server_url}/login`

    try{
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userObj)
        });

        if(!response.ok){
            throw new Error(`Response Status: ${response.status}`)
        }
        document.getElementById('response').textContent = ''
        const result = await response.json()
        //console.log(result)
    }catch(error){
        document.getElementById('response').textContent = "Username or Password is incorrect.";
    }


    }

    useEffect(()=>{
       
        const { message } = location.state || {};
        document.getElementById('response').textContent = message;
    }, []);

    

    return(
        <div id="auth" className="container">
            <p id="response"></p>
            <h3>Log In</h3>
            <form onSubmit={handleSubmit} id="login" action='' className="form" method="post">

                <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" placeholder="user@example.com" required></input>
                </div>

                <div className="field">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" required></input>
                </div>
                <input className="button" type="submit" value={"Log In"}/>
            </form>
        </div>
    )
}

export default Login