import { useState } from "react";
export default function MultiCheckBox() {
    const programs = ["C","Java","Python","JavaScript"];
    const [prgs, setPrgs] = useState([]);
    const handleChange = (e) =>{
        /// ...prgs คือการกระจายค่าใน array prgs ออกมา
        if(e.target.checked) setPrgs([...prgs,e.target.value]);
        // filter คือการกรองค่าใน array prgs ออกมา
        else setPrgs(prgs.filter(p => p !== e.target.value));
    }
    return(
        <div>
        <h2> Programs that you can choose :</h2>
        {
            programs.map((p) => (
                <span key={p}>
                    <input type="checkbox" value={p} onChange={handleChange}/>
                    <label> {p} </label>
                </span>
            )
            )
        }
        <hr/>
        <h3> You choose : 
            {prgs.map((p,i) => {return <span key={i}> {p} </span>})}
        </h3>
        </div>
    );
}