import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {

  const [nayoks, setNayoks] = useState([])

  useEffect(()=>{
fetch('https://jsonplaceholder.typicode.com/users')
.then(res=> res.json())
.then(data => setNayoks(data))
  },[])

  // const nayoks = [{name:'Jasim', age:56 }, {name:'Deepjal', age:61 },{name:'BppaRaz',age:15 },   {name:'Omor Sani',age:35},{name: 'Alomgir',age:45}]
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
           
          {
           nayoks.map(nk => <Nayok name={nk.name} key={nk.id} age={nk.age} >  </Nayok>) 
          }
 
 <MovieCount></MovieCount>
 
      </header>
    </div>
  );
}

function MovieCount (){
const [ count , setCount] = useState(0);

const handelClick = () =>  setCount(count+1);
  return (
    <div>
      <button onClick={handelClick} > Add Movie </button>
      <h2> Number Of Movie: {count} </h2>
      <MovieDisplay movies={count} ></MovieDisplay>
      <MovieDisplay movies={count+5} ></MovieDisplay>
      <MovieDisplay movies={count+2} ></MovieDisplay>
      <MovieDisplay movies={count+9-8*1} ></MovieDisplay>

      {/* {
        nayoks.map(nk => <Nayok name={nk}> </Nayok> )
      } */}


    </div>
  )
}

function MovieDisplay(props){
  return(
    <h2> Movies I Have Acted:{props.movies}  </h2>
  )

}

function Nayok(props){
const nayokStyle = {
  border:'2px solid purple ',
  margin:'20px'
}
  return (
    <div style={nayokStyle} >
    <h1> Ami Nayak-{props.name} </h1>
    <h3> I have done 5 movies in {props.age}  </h3>
    </div>
  )
}

export default App;
