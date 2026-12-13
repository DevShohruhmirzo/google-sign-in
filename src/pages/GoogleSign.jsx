import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import React, { useState } from 'react'
import FireBase from '../firebase/Firebase'
FireBase();

function GoogleSign() {
    const [user, setUser] = useState({})
   const auth = getAuth()
  const provider = new GoogleAuthProvider()

  const handleGoogleSignIn = ()=>{
    signInWithPopup(auth, provider).then((res)=>{
        setUser(res.user)
    })
  }


  return (
    <div>
        <button onClick={handleGoogleSignIn}> 💻 Google Sign In</button>

        <div className="data">
            <img src={user.photoURL} alt="" />
            <h1>{user.displayName}</h1>
            <p>{user.email}</p>
        </div>
    </div>
  )
}

export default GoogleSign
