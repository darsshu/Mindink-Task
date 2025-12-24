import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className=' border p-5 border-black  flex justify-around'>
            <Link className='px-4 py-2 border border-yellow-400 bg-black text-white rounded-sm hover:scale-105 transition-all duration-500 hover:bg-yellow-300 hover:text-black' to="/dynamic">Go to Dynamic Task</Link>
            <Link className='px-4 py-2 border border-yellow-400 bg-black text-white rounded-sm hover:scale-105 transition-all duration-500 hover:bg-yellow-300 hover:text-black' to="/newtask">Go to New Task</Link>

        </div>
    )
}

export default Home