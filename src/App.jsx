import React ,{useState}from 'react'
import Nav from './Pages/nav.jsx'
import {Route,Routes} from 'react-router-dom'
import Display from './Pages/Display.jsx'
import Repo from './Pages/repo.jsx'



const App = () => {
  const [username, setusername] = useState( "")
  const [profile, setprofile] = useState("")
  async function git(e){
    e.preventDefault();
    let data = await fetch(`https://api.github.com/users/${username}`);
    let result = await data.json()
    console.log(result);
    setprofile(result);
    setusername(result);
  }
  
  
  return (
    <div id="div0">
      <div id="box"></div>
      <div id="div1">
        <Nav />
        
        <h1 id="heading">Explore GitHub Profiles</h1>
<p>Enter a GitHub username to view their profile details</p><hr/>
<form onSubmit={git}>
  <div>
    <input
      type="text"
      placeholder="Enter GitHub Username"
      value={username}
      onChange={(e) => setusername(e.target.value)}
    />

    <button type="submit">Search</button>
  </div>
</form>

<Display profile={profile} username={username}/>
<Repo profile={profile} />



      </div>
      
    </div>
  )
}

export default App
 