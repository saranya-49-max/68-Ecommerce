import './student-css.css';
function Student(props) {

        <div>
            <h3 style={myStyle}className='Stname'> Student name : {props.name} </h3><br/>
            <h3> style={n} className='Stno' Student No : {props.no}</h3><br/>
            <h3 style={a} className='Stsec'>Section :{props.section}</h3><br/>
            <img src={props.pic} alt="myPro" className='studentCard'/><br/>
            </div>
}
export default Student;