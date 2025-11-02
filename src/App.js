import logo from './logo.svg';
import './App.css';
import  Firstcomponent   from './Firstcomponent';
import  Secondcomponent  from './Secondcomponent';
import  Stateexample     from './Stateexample';
import BootstrapExample from './BootstrapExample';

function App() {
  let name ="amir"
  let age = 25
  let salary = 30000
  const disp = () =>{
    alert ('welcome react')
  }
  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>

    <div>
      
     <Firstcomponent/>
     <Secondcomponent myname={name} myage={age} sal={salary}/>
     <Stateexample/>
     <BootstrapExample/>
    </div>
    
  );
}

export default App;
