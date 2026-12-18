import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const server_url = "http://localhost:3000"

function profile(){
    //gets profile data on render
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

            // Store user object into localStorage
            localStorage.setItem('user', JSON.stringify(result));

            // update page with details
            document.getElementsByClassName('profile-pic')[0].src = result.profile_pic_url 
            document.getElementById('name').textContent = result.name
            document.getElementById('email').textContent = result.email
            document.getElementById('date').textContent = result.date_joined
            document.getElementById('streak').textContent = `${result.streak}`
        }catch(error){
            console.log(error)
        }
        }
        fetchData()

    },[])

    const navigate = useNavigate()

    const edit = () => {
        navigate("/edit-profile")
    }

    return(
        <div id="profile-page">

            <div className='inner-container'>
                <div className="profile-pic-wrapper">
                    <img className="profile-pic" src={null} />
                </div>
                    
                

                <div id='content'>
                
                <p id="name"></p>

                <div id="center">
                    <div>
                    <label>Email Address
                        <p id="email"></p>
                    </label>
                    <label>Date Joined
                        <p id="date"></p>
                    </label>
                    </div>
                    <button onClick={edit} className="button edit-btn" id="editBtn">Edit</button>
                </div>

                <label id="streak-label">Streak
                <p id="streak"></p>days
                </label>
                </div>
            </div>
        </div>
    )
}

export default profile