import { useState } from 'react'
import { profile } from '../../data/profile.js'
import './Avatar.css'

// Shows the photo; falls back to initials if the file is missing.
export default function Avatar() {
  const [ok, setOk] = useState(true)
  return (
    <div className="avatar">
      {ok
        ? <img src={profile.photo} alt={profile.name} onError={() => setOk(false)} />
        : <span>{profile.initials}</span>}
    </div>
  )
}
