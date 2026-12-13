import React from 'react'

const Display = (props) => {
  
  return (
    <div id="display">
      <div>
        <div id="contents">
        <img src={props.profile?.avatar_url} alt="GitHub Avatar" />
        <div>
            <a href={props.profile?.html_url} target="_blank" rel="noreferrer">
  <button>View Profile</button>
</a>
        </div></div>
        <h1>{props.profile?.name || props.profile?.login}</h1>
        <p>{props.profile?.bio || "No bio available"}</p>
        <ol id="list">
            <li user="">
               Follower: {props.profile?.followers}
            </li>
            <li>
             Following:   {props.profile?.following}
            </li>
            <li>
             Repos:   {props.profile?.public_repos}
            </li>
        </ol>
      </div>
    </div>
  )
}

export default Display
