
import React from 'react'

const Display = ({ profile }) => {

  return (
    <div id="display">
      <div>

        <div id="contents">
          <img
            src={profile?.avatar_url}
            alt="GitHub Profile"
          />

        
        </div>

        <h1>{profile?.name || profile?.login}</h1>

        <p id="username">
          @{profile?.login}
        </p>

        <p>{profile?.bio || "No bio available"}</p>

        
<div id="list">

  <div className="stat">
    <h2>{profile?.followers ?? 0}</h2>
    <p>Followers</p>
  </div>

  <div className="stat">
    <h2>{profile?.following ?? 0}</h2>
    <p>Following</p>
  </div>

  <div className="stat">
    <h2>{profile?.public_repos ?? 0}</h2>
    <p>Repositories</p>
  </div>
   

</div>
 <div>
            <a
              href={profile?.html_url}
              target="_blank"
              rel="noreferrer"
            >
              <button id="view">View Profile</button>
            </a>
          </div>

      </div>
    </div>
  )
}

export default Display
