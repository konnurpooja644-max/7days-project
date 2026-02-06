import React from 'react'
import './All.css'
import Corousel from "./Corousel"
import './All.css'


const Navbar = ({state,statefun}) => {
  return (
    <div className='Main-Head'>
      
      <div className='main'>

      <div className='main-head'>
        <h1>Movie</h1>

      
      <img className='cenema' src="https://i.pinimg.com/474x/c5/54/16/c5541666463bd63ce4e45f5f80cd7ba0.jpg" alt="" />
       </div>


      <div className='sub-head'>
       <p>HOME</p>
       <p>BLOG</p>
       <p>EVENTS</p>
       <p>TEAM</p>
       <p>CONTACT</p>
        <p  style={{color:"black"}}>{state}</p>
      
       </div>
       <div className='sign'>
               

        <p><button onClick={()=>statefun(!state)}>{state?"Logout":"Login"}</button></p>
       </div>
      </div>
        

      <div>
        <img className='image-style' src="https://blog.ipleaders.in/wp-content/uploads/2017/06/BV-Acharya-67.jpg" alt="" />

      </div>
      <br></br>
      <div className='main1'>

        <div className='names'>
    
        <button>Released</button>
        <button>Upcoming</button>
        <button>Online Movies</button>
       
      </div>
      <br></br>


      <div className='header'>
        <h1>RELEASED MOVIES </h1>
      </div>
      <br></br>
     
       <div className='main-class' >

       
      <div className='Box2'>
        <img className='image-style1' src="https://static.digit.in/OTT/v2/images/o2-1469349.jpg" alt="" />
       <p><center>Hebbuli Movie</center></p>
      </div>

      <div className='Box2'>
        <img  className='image-style1' src="https://i.ytimg.com/vi/Q-yJcnX0Qzg/hqdefault.jpg" alt="" />
        <p><center>Kantara Movie</center></p>
      </div>

      <div className='Box2'>
        <img className='image-style1' src="https://c.saavncdn.com/253/Adharam-Madhuram-Kannada-2023-20231130213149-500x500.jpg" alt="" />
        <p><center>Adaram Madhuram Movie</center></p>
      </div>
  
      <div className='Box2'>
        <img className='image-style1' src="https://c.saavncdn.com/032/Dhamaka-Kannada-2021-20220805100305-500x500.jpg" alt="" />
        <p><center>Dhamak Movie</center></p>
      </div>
  

    
      </div>

        <div className='sub-img'>

        <div className='Box3'>
        <img className='image-style2' src="https://i.ytimg.com/vi/WEnwIunCdxs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD8QogwQ4IwIRSviSAqsU72zge97w" alt="" />
       <p><center>Lovely Movie</center></p>
      </div>

      <div className='Box3'>
        <img  className='image-style2' src="https://kannadasongslyrics.in/KannadaLyrics/app/webroot/files/upload_lyrics_img/1584518280672.jpg" alt="" />
        <p><center>Love You Chinna Movie</center></p>
      </div>

      <div className='Box3'>
        <img className='image-style2' src="https://i.ytimg.com/vi/EDE10UUnAzM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDdHJNqN7U7cCAyMmAHfw7RPnrEnA" alt="" />
        <p><center>Raider Movie</center></p>
      </div>
  
      <div className='Box3'>
        <img className='image-style2' src="https://sund-images.sunnxt.com/101852/1600x1200_Kiss_101852_b04a66e0-2aa7-4f7a-b2b3-a4b92a557019.jpg" alt="" />
        <p><center>Kiss Movie</center></p>
      </div>

     </div>

     </div>
     <br></br>
     <br></br>

     




     <div className='headline'>
      <h1>UPCOMING MOVIES</h1>
     </div>
     <br></br>

    <div>
      <Corousel/>
    </div>
    <br></br>

    

     <div className='color1'>
     <h1>ONLINE MOVIES</h1>
     </div>
     <div className='color'> 
     

     <div className='Action'>
      <p>Action</p>
      <p>Adventure</p>
      <p>Animation</p>
      <p>Biography</p>
      <p>Comedy</p>
      <p>Crime</p>

     </div>

     
     <div className='Drama'>
      <p>Documentary</p>
      <p>Drama</p>
      <p>Family</p>
      <p>Featured</p>
      <p>Film Noir</p>
      <p>Horror</p>

     </div>

     <div className='Music'>
      <p>Movies</p>
      <p>Musical</p>
      <p>Mystery</p>
      <p>Reality TV & News</p>
      <p>Romance</p>
      <p>Sci-fi</p>

     </div>

     <div className='Sport'>
      <p>Sport</p>
      <p>Talk Show</p>
      <p>Thriller</p>
      <p>War</p>
      <p>Western</p>
      

     </div>
     </div>


    <div className='Now'>
    <h1>Ticket Booking</h1>
     </div>
     <div className='Book'>
    <p>"Book your tickets now...</p>
    <p>Popcorn tastes better under glowing theater lights".</p>
    </div>
   
     <div className='scan'>
      <img className='scanner'src="https://camo.envatousercontent.com/8ddd7c95a94e800a5aabb381b18a2f020f7fe854/68747470733a2f2f692e6962622e636f2f30686e347130472f43696e657a7a616170702e706e67" alt="" />
     </div>
     




     










    </div>
      
    
  )
}

export default Navbar
