//import logo from './logo.svg';
import myPro from './S__53043204.jpg';
import Student  from './coponent/students';
import './App.css';
import Header from './coponent/header';
import ReactState from './coponent/ReactState';
import FormText from './coponent/FormText';
import RadioFrom from './coponent/RedioFrom';

function App() {
  return (
    <>
      <Header />
      <Student name= 'Saranya chumueang' no='8' section='Digital Business Techonology' pic={myPro}/>;
      <ReactState/>
      <FormText/>
      <RadioFrom/>
   </>
  );
}

export default App;