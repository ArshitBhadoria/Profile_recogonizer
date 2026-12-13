import React from 'react'

const Repo = (props) => {
  return (
    <div id="repo">
      <a
        href={`${props.profile?.html_url}?tab=repositories`}
        target="_blank"
        rel="noreferrer"
      >
        <button type="button" id="btn">View Repositories</button>
      </a>
    </div>
  )
}

export default Repo