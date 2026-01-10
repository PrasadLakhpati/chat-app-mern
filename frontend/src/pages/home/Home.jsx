import React from 'react'
import Sidebar from '../../components/sidebar/Sidebar'
import MessageContainer from '../../components/messages/MessageContainer'

const Home = () => {
  return (
    <div className='flex p-2 sm:h-[450px] md:h-[550px] overflow-hidden  bg-clip-padding backdrop-filter bg-opacity-0 rounded-lg shadow-md bg-white/10 backdrop-blur-lg border border-white/20'>
       <Sidebar/>
       <MessageContainer/>
    </div>
  )
}

export default Home
