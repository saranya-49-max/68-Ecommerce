import { useSate, useState } from "react";
import "./ReactState.css"; //ใช้ css ที่คุณตกเเต่งไว้

const ReactState = () => {
    const [name,setname] = useState("namwan");
    const [age,setage] = useState("19");

    const updateInfo = () => {
        setname("bell");
        setage(19);
    };

    return (
        <div className="studentCard">
            <h1> className="her"React useState</h1>

           <div className="stname">{name}</div>
           <div className="stno">{age}</div>

        <button className="btnUpdate" onAuxClick={updateInfo}>
            update Info
        </button>
        </div>
    );
};

export default ReactState;