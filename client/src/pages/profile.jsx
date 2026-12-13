import { useEffect } from 'react'

const server_url = "http://localhost:3000"

function profile(){
    
    useEffect(()=>{
        async function fetchData(){
        const token = localStorage.getItem('token');
        const url = `${server_url}/profile`

        try{
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `${token}`
                }
            });

            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }

            const result = await response.json();
            console.log(result);

            // update page with details
            document.getElementById('profile-pic').src = "https://i.pinimg.com/736x/00/0e/75/000e751a1853076113bdeb7d25a5e29e.jpg"
            document.getElementById('name').textContent = result.name
            document.getElementById('email').textContent = result.email
            document.getElementById('streak').textContent = result.streak
        }catch(error){
            console.log(error)
        }
        }
        fetchData()
    },[])

    return(
        <div className="container">
            <h1>Profile</h1>
            <label>Profile Pic
                <img id="profile-pic" src={null} />
            </label>

            <label>Name
                <p id="name"></p>
            </label>

            <label>Email Address
                <p id="email"></p>
            </label>

            <label>Streak
                <p id="streak"></p>
            </label>
        </div>
    )
}

export default profile