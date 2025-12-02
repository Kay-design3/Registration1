import { Link } from 'react-router-dom'

function Signup() {
    return (

    <div className="p-15 bg-white rounded-l-lg max-md:rounded-lg">
        <form className='flex flex-col gap-2 w-80'>
            <h1 className="text-2xl font-bold mb-3 text-amber-400 text-center">Welcome to CodetheEarth</h1>
            <p className="text-gray-700 mb-2 text-center">Join our community of developers and start building amazing projects today!</p>
            <span className="text-md text-gray-800 g">Username:</span> 
            <input type="text" placeholder="Enter your username" className='border-2 outline-none p-1 rounded-sm focus:bg-amber-100' />
            <span className="text-md text-gray-800">Email:</span>
            <input type="email" placeholder="Enter your email" className='border-2 outline-none p-1 rounded-sm focus:bg-amber-100'/>
            <span className="text-md text-gray-800">Password:</span> 
            <input type="password" placeholder="Enter your password" className='border-2 outline-none p-1 rounded-sm focus:bg-amber-100'/>
            <button className="bg-indigo-600 text-white py-2 rounded mt-4">Sign Up</button>
            <p className="text-sm text-gray-600 mt-2 text-center">Have an account? <Link to="/signin" ><a className='text-amber-500'>Sign in</a></Link></p>
        </form>
    </div>

    );
}  

export default Signup;
