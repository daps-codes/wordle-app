import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function EditProfile(){
    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem('user'))
    
    const goBack = () => {
        navigate('/profile')
    }
    useEffect(()=>{
        
        document.getElementsByClassName("profile-pic")[0].src = user.profile_pic_url
        
    }, [])

    return (
        <>
        <form id="edit-profile">
            <button onClick={goBack}>Back</button>
            <div className="field">
                <div className="profile-pic-wrapper">
                    <img className="profile-pic" src={null} />
                </div>
            </div>

            <div className="field">
                <label htmlFor="name">Name</label>
                <input type="name" name="name" placeholder={user.name}></input>
            </div>

            <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" placeholder={user.email}></input>
            </div>

            <button className="button edit-btn" id="editBtn">Save Changes</button>
        </form>
        </>
    )
}

export default EditProfile;