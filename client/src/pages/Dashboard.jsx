import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Dashboard.css';

// Fix for default marker icon in leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to update map view
function ChangeView({ center, zoom }) {
    const map = useMap();
    map.setView(center, zoom);
    return null;
}

// Helper component to handle map clicks
function MapEvents({ setPosition, setLocationText }) {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            setPosition([lat, lng]);
            setLocationText(`📍 Location captured: ${lat.toFixed(5)}, ${lng.toFixed(5)}`);
        },
    });
    return null;
}

const Dashboard = () => {
    const [title, setTitle] = useState('');
    const [issueType, setIssueType] = useState('');
    const [description, setDescription] = useState('');
    const [urgency, setUrgency] = useState('Medium');
    const [position, setPosition] = useState([51.505, -0.09]); // Default position
    const [locationText, setLocationText] = useState('Detecting location...');
    const [image, setImage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Auth & Profile State
    const [userData, setUserData] = useState(null);
    const [showMenu, setShowMenu] = useState(false);
    const navigate = useNavigate();

    const fileInputRef = useRef(null);

    useEffect(() => {
        // Fetch User Data
        const fetchUserData = async () => {
            try {
                axios.defaults.withCredentials = true;
                const { data } = await axios.get("/api/user/data");
                if (data.success) {
                    setUserData(data.userData);
                } else {
                    navigate('/'); // Go to login if not authenticated
                }
            } catch (error) {
                console.error("Error fetching user data", error);
                navigate('/');
            }
        };

        fetchUserData();

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;
                    setPosition([lat, lng]);
                    setLocationText(`📍 Location captured: ${lat.toFixed(5)}, ${lng.toFixed(5)}`);
                },
                () => {
                    setLocationText('❌ Location access denied');
                }
            );
        } else {
            setLocationText('❌ Geolocation not supported');
        }
    }, [navigate]);

    const handleLogout = async () => {
        try {
            const { data } = await axios.post("/api/auth/logout");
            if (data.success) {
                navigate('/');
            }
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData();
        formData.append("title", title);
        formData.append("type", issueType);
        formData.append("description", description);
        formData.append("urgency", urgency);
        formData.append("lat", position[0]);
        formData.append("lng", position[1]);
        formData.append("address", locationText);
        if (image) formData.append("image", image);

        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.post("/api/issues/create", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (data.success) {
                alert("✅ Issue Reported Successfully!");
                // Reset form
                setTitle('');
                setIssueType('');
                setDescription('');
                setUrgency('Medium');
                setImage(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
            } else {
                alert("❌ Error: " + data.message);
            }
        } catch (error) {
            console.error(error);
            alert("❌ Submission Failed: " + (error.response?.data?.message || error.message));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="dashboard-body">
            <div className="electric-box">
                {/* User Profile Icon */}
                <div className="profile-icon" onClick={() => setShowMenu(!showMenu)}>
                    <i className="fa-solid fa-user"></i>
                </div>

                {/* Profile Dropdown */}
                {showMenu && (
                    <div className="profile-dropdown">
                        <div className="dropdown-header">
                            Welcome, <span className="user-name">{userData?.name || "User"}</span>
                        </div>
                        <div className="dropdown-item logout-item" onClick={handleLogout}>
                            <i className="fa-solid fa-right-from-bracket"></i> Logout
                        </div>
                    </div>
                )}

                <div className="title-electric">⚡ Report Civic Issue</div>

                <div className="container-electric">
                    {/* FORM SECTION */}
                    <div className="form-box-electric" onClick={() => showMenu && setShowMenu(false)}>
                        <form id="reportForm" onSubmit={handleSubmit}>
                            <label className="label-electric">Title</label>
                            <input
                                type="text"
                                className="select-electric" // Reusing style for consistency
                                placeholder="Enter issue title..."
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />

                            <label className="label-electric">Issue Type</label>
                            <select
                                className="select-electric"
                                required
                                value={issueType}
                                onChange={(e) => setIssueType(e.target.value)}
                            >
                                <option value="">Select Issue</option>
                                <option>Pothole</option>
                                <option>Garbage</option>
                                <option>Street Light</option>
                                <option>Water Leakage</option>
                                <option>Drainage</option>
                                <option>Other</option>
                            </select>

                            <label className="label-electric">Description</label>
                            <textarea
                                className="textarea-electric"
                                placeholder="Describe the issue..."
                                required
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>

                            <label className="label-electric">Urgency</label>
                            <select
                                className="select-electric"
                                required
                                value={urgency}
                                onChange={(e) => setUrgency(e.target.value)}
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>

                            <label className="label-electric">Upload Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                className="file-input-electric"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                            />

                            <button type="submit" className="button-electric" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Submit Report"}
                            </button>
                        </form>
                    </div>

                    {/* MAP SECTION */}
                    <div className="map-box-electric">
                        <div className="location-overlay-electric">
                            {locationText}
                        </div>
                        <MapContainer
                            center={position}
                            zoom={16}
                            scrollWheelZoom={true}
                            className="leaflet-container-electric"
                            id="map"
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <ChangeView center={position} zoom={16} />
                            <MapEvents setPosition={setPosition} setLocationText={setLocationText} />
                            <Marker position={position}>
                            </Marker>
                        </MapContainer>
                    </div>
                </div>

                {/* Recent Reports Button */}
                <Link to="/reports" className="recent-reports-btn">
                    Recent Reports <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;

