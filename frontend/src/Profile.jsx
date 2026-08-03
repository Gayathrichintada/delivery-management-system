import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {

        axios.get(
            "http://localhost:5000/api/user/profile",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        .then(res => setUser(res.data.user))
        .catch(err => {
            alert(err.response?.data?.message || "Unable to load profile");
            navigate("/login");
        });

    }, [navigate, token]);

    if (!user)
        return (
            <div className="profile-container">
                <h2>Loading...</h2>
            </div>
        );

    return (

        <div className="profile-container">

            <div className="profile-card">

                <div className="avatar">
                    {user.name.charAt(0).toUpperCase()}
                </div>

                <h2 className="profile-name">
                    {user.name}
                </h2>

                <div className="info-box">
                    <h4>📧 Email</h4>
                    <p>{user.email}</p>
                </div>

                <div className="info-box">
                    <h4>📱 Phone</h4>
                    <p>{user.phone}</p>
                </div>

                <div className="info-box">
                    <h4>🏠 Address</h4>
                    <p>{user.address}</p>
                </div>

                <button
                    className="back-btn"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>

            </div>

        </div>

    );
}

export default Profile;