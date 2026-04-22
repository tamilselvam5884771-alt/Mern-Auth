import { useState, useRef } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
// Retain default marker icon
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import Stepper, { Step } from './Stepper';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;


function LocationMarker({ position, setPosition, setLocationText }) {
    const map = useMapEvents({
        click(e) {
            setPosition(e.latlng);
            setLocationText(`Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`);
        },
        locationfound(e) {
            setPosition(e.latlng);
            map.flyTo(e.latlng, map.getZoom());
            setLocationText(`Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`);
        },
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
}

const ReportIssueForm = ({ onSuccess }) => {
    // Form State
    const [userName, setUserName] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState("Pothole");
    const [urgency, setUrgency] = useState("Medium");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [locationText, setLocationText] = useState("Streetlight Outuge"); // Placeholder/Default
    const [position, setPosition] = useState({ lat: 51.505, lng: -0.09 }); // Default

    const fileInputRef = useRef(null);
    // const [submitStatus, setSubmitStatus] = useState("idle"); // idle, submitting, success, error

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async () => {
        // e.preventDefault(); // Not needed as it's not a form submit event
        const formData = new FormData();
        formData.append("userName", userName); // Assuming backend can accept this or we just use it for display
        formData.append("title", title);
        formData.append("description", description);
        formData.append("type", type);
        formData.append("urgency", urgency);
        formData.append("lat", position.lat);
        formData.append("lng", position.lng);
        formData.append("address", locationText);
        if (image) formData.append("image", image);

        try {
            axios.defaults.withCredentials = true;
            // setSubmitStatus("submitting");
            const { data } = await axios.post("/api/issues/create", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (data.success) {
                alert("Issue Submitted Successfully!");
                if (onSuccess) onSuccess();
                // Reset form
                setUserName("");
                setTitle("");
                setDescription("");
                setImage(null);
                setPreview(null);
                // setSubmitStatus("success");
            } else {
                alert(data.message);
                // setSubmitStatus("error");
            }
        } catch (error) {
            alert(error.response?.data?.message || "Submission Failed");
            // setSubmitStatus("error");
        }
    };

    return (
        <div style={{ width: '100%', margin: '0 auto' }}>
            <Stepper
                initialStep={1}
                onStepChange={(step) => {
                    console.log("Step changed to:", step);
                }}
                onFinalStepCompleted={() => {
                    handleSubmit();
                }}
                backButtonText="Previous"
                nextButtonText="Next"
            >
                {/* Step 1: User Name */}
                <Step>
                    <div className="flex flex-col gap-10 text-center items-center justify-center py-16">
                        <div>
                            <h2 className="text-5xl font-black text-black mb-4 tracking-tighter uppercase">Who are you?</h2>
                            <p className="text-slate-600 text-xl font-medium">Identify yourself to start the report.</p>
                        </div>
                        <div className="w-full max-w-lg flex flex-col gap-2">
                            <label className="text-left font-bold text-black text-xs uppercase tracking-[0.2em] ml-2">Your Name</label>
                            <input
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                placeholder="Anonymous"
                                className="bg-white border-4 border-slate-200 rounded-3xl p-7 text-2xl outline-none text-black font-black placeholder:text-slate-300 focus:border-black shadow-[20px_20px_0px_rgba(0,0,0,0.05)] transition-all w-full"
                            />
                        </div>
                    </div>
                </Step>

                {/* Step 2: Issue Details */}
                <Step>
                    <div className="flex flex-col gap-10 py-6">
                        <h2 className="text-4xl font-black text-black border-b-4 border-slate-200 pb-6 uppercase tracking-tight">Issue Details</h2>

                        {/* Title */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-black text-sm uppercase tracking-widest">Issue Name / Title</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="E.g., Major Leakage"
                                className="bg-white border-4 border-slate-200 rounded-2xl p-6 text-xl outline-none text-black font-black placeholder:text-slate-300 focus:border-black shadow-md transition-all"
                            />
                        </div>

                        {/* Issue Type */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-black text-sm uppercase tracking-widest">Type of Issue</label>
                            <div className="relative">
                                <select
                                    value={type} onChange={(e) => setType(e.target.value)}
                                    className="w-full bg-white border-4 border-slate-200 rounded-2xl p-6 text-xl outline-none text-black font-black focus:border-black appearance-none cursor-pointer transition-all"
                                >
                                    <option className="bg-white text-black">Pothole</option>
                                    <option className="bg-white text-black">Graffiti</option>
                                    <option className="bg-white text-black">Broken Streetlight</option>
                                    <option className="bg-white text-black">Water Leakage</option>
                                    <option className="bg-white text-black">Road Damage</option>
                                    <option className="bg-white text-black">Other</option>
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-black pointer-events-none text-2xl">
                                    <i className="fa-solid fa-caret-down"></i>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-black text-sm uppercase tracking-widest">Detailed Description</label>
                            <textarea
                                placeholder="Tell us more about what's happening..."
                                value={description} onChange={(e) => setDescription(e.target.value)}
                                className="bg-white border-4 border-slate-200 rounded-2xl p-6 text-xl outline-none text-black font-black placeholder:text-slate-300 focus:border-black shadow-md resize-none h-48 transition-all"
                            />
                        </div>

                        {/* Urgency */}
                        <div className="flex flex-col gap-6 bg-white p-8 rounded-3xl border-2 border-slate-200 shadow-sm">
                            <label className="font-bold text-black text-sm uppercase tracking-widest">Urgency Level</label>
                            <div className="flex items-center gap-8 px-2">
                                <span className="text-black font-black text-sm w-12 uppercase">Low</span>
                                <div className="flex-1 relative h-6 bg-slate-100 rounded-full border-2 border-slate-200">
                                    <div
                                        className="absolute h-full bg-black rounded-full transition-all duration-300"
                                        style={{ width: urgency === 'Low' ? '0%' : urgency === 'Medium' ? '50%' : '100%' }}
                                    ></div>
                                    <input
                                        type="range" min="1" max="3" step="1"
                                        value={urgency === "Low" ? 1 : urgency === "Medium" ? 2 : 3}
                                        onChange={(e) => {
                                            const val = Number(e.target.value);
                                            setUrgency(val === 1 ? "Low" : val === 2 ? "Medium" : "High");
                                        }}
                                        className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    <div
                                        className="absolute w-10 h-10 bg-white border-4 border-black rounded-full top-1/2 transform -translate-y-1/2 -ml-5 shadow-lg pointer-events-none transition-all duration-300"
                                        style={{ left: urgency === 'Low' ? '0%' : urgency === 'Medium' ? '50%' : '100%' }}
                                    ></div>
                                </div>
                                <span className="text-black font-black text-sm w-12 text-right uppercase">High</span>
                            </div>
                            <div className="text-center text-2xl font-black text-black uppercase tracking-widest">
                                {urgency} Priority
                            </div>
                        </div>
                    </div>
                </Step>

                {/* Step 3: Location */}
                <Step>
                    <div className="flex flex-col gap-10 py-6 h-full">
                        <h2 className="text-4xl font-black text-black border-b-4 border-slate-200 pb-6 uppercase tracking-tight">Location</h2>
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-black text-sm uppercase tracking-widest">Address / Landmarker</label>
                            <input
                                type="text"
                                placeholder="E.g., Near City Center"
                                value={locationText} onChange={(e) => setLocationText(e.target.value)}
                                className="bg-white border-4 border-slate-200 rounded-2xl p-6 text-xl outline-none text-black font-black placeholder:text-slate-300 focus:border-black shadow-md transition-all"
                            />
                        </div>

                        {/* Map */}
                        <div className="bg-slate-100 rounded-3xl overflow-hidden h-[30rem] border-4 border-slate-200 relative shadow-2xl">
                            <MapContainer
                                center={[51.505, -0.09]}
                                zoom={13}
                                zoomControl={false}
                                style={{ height: "100%", width: "100%" }}
                            >
                                <TileLayer
                                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                                />
                                <LocationMarker position={position} setPosition={setPosition} setLocationText={setLocationText} />
                            </MapContainer>
                            <div className="absolute top-6 right-6 z-[400] bg-black px-6 py-3 rounded-2xl shadow-xl text-white font-black uppercase tracking-widest border-2 border-slate-800">
                                <i className="fa-solid fa-location-dot mr-2"></i> Tap to Pin
                            </div>
                        </div>
                    </div>
                </Step>

                {/* Step 4: Finalize */}
                <Step>
                    <div className="flex flex-col gap-10 py-6">
                        <h2 className="text-4xl font-black text-black border-b-4 border-slate-200 pb-6 uppercase tracking-tight">Final Check</h2>

                        {/* Upload */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-black text-sm uppercase tracking-widest">Photo Evidence</label>
                            <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-3xl p-12 flex flex-col justify-center items-center gap-6 group hover:border-black hover:bg-black/5 transition-all cursor-pointer" onClick={() => fileInputRef.current.click()}>
                                {preview ? (
                                    <div className="relative w-full">
                                        <img src={preview} className="max-h-96 w-full object-contain rounded-2xl shadow-2xl" />
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setImage(null); setPreview(null); }}
                                            className="absolute -top-4 -right-4 bg-red-600 hover:bg-red-500 text-white rounded-full p-4 w-12 h-12 flex items-center justify-center shadow-2xl border-4 border-white transition-colors"
                                        >
                                            <i className="fa-solid fa-times text-xl"></i>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center text-slate-400 gap-6 group-hover:text-black transition-colors">
                                        <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center shadow-xl group-hover:border-black transition-all">
                                            <i className="fa-solid fa-cloud-arrow-up text-4xl"></i>
                                        </div>
                                        <div className="text-center">
                                            <span className="font-black text-2xl block text-black transition-colors">CHOOSE IMAGE</span>
                                            <span className="text-sm font-bold opacity-50 uppercase tracking-widest">Recommended for faster action</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        </div>

                        {/* Final Summary Card */}
                        <div className="bg-white rounded-3xl p-10 border-2 border-slate-200 shadow-2xl">
                            <h4 className="font-black text-black mb-8 text-2xl flex items-center gap-4 border-b border-slate-100 pb-6 leading-none tracking-tight">
                                <i className="fa-solid fa-clipboard-list text-black"></i> REVIEW REPORT
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-1">
                                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Reporter</p>
                                    <p className="font-black text-black text-2xl">{userName || "ANONYMOUS"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Category</p>
                                    <p className="font-black text-black text-2xl uppercase">{type}</p>
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Issue</p>
                                    <p className="font-black text-black text-2xl">{title || "NO TITLE"}</p>
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Location</p>
                                    <p className="font-medium text-slate-500 text-lg leading-relaxed break-words italic">{locationText}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Step>
            </Stepper>
        </div>
    );
};

export default ReportIssueForm;
