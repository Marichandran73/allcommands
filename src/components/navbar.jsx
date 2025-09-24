import React from 'react'
import '../App.css'

const navbar = () => {
  return (
    <>
    <nav className='navhead'>
        <div><img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="" /></div>
        <div className='searchbar'>
            <input type="text"></input>
            <ol className='list'>
                <li>Home</li>
                <li>about</li>
                <li>service</li>
                <li>contact</li>
            </ol>
        </div>
        </nav></>
  )
}

export default navbar