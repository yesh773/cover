import Map from "./map.jsx";
import { a } from "./x.js";
import { b } from "./x.js";
function App() {
  return (
    <>
      {a.map((me) => {
       return <Map  name={me.name} age={me.age} />
      })}

      <h1>hello world</h1>
      {
        b.map(c=>{
          return <Map name={c.name} role={c.role}/>
        })
      }
    </>
  );
}

export default App;
