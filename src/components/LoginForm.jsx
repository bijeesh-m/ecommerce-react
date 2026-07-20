import React from 'react'

const LoginForm = () => {
  return (
    <div className=' w-full p-20'>
        <form className=' w-full flex flex-col gap-6'>
            <h1 className=' text-4xl font-bold text-center'>Sign In</h1>
            <div className=' w-full'>
                <label htmlFor="username">Username</label>
                <input className=' border outline-none w-full mt-2 px-5 py-3' type="text" name="username" id="username" />
            </div>
            <div>
                <label htmlFor="password">Password</label>
                <input className=' border outline-none w-full mt-2 px-5 py-3' type="text" name="password" id="password" />
            </div>
        </form>
    </div>
  )
}

export default LoginForm