import React from 'react'
import { useContext } from 'react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom'
import PasswordContext from '../context/PasswordContext';
import { toast } from 'react-toastify';

const SignUp = () => {
   const [signupForm , setsignupForm] = useState({name:"",email:"",password:"",confirmPassword:""});

   const {BACKENDURL} = useContext(PasswordContext);

   const handleChange = (e)=>{
    const {name,value } = e.target;

    setsignupForm((prev)=>({
        ...prev,
        [name]:value,
    }))
   }

   const handleSignup = async (e)=>{
    e.preventDefault();

    if(signupForm.password != signupForm.confirmPassword){
        return toast.error("Password is not matching")
    }

    try {
        const response = await fetch(`${BACKENDURL}/signup`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(signupForm)
        })

        const data = await response.json();

        if(response.ok){
            console.log(data.message);
            toast.success(data.message);
        }
        else{
            console.log(data.message);
            toast.error(data.message)
        }
    } catch (error) {
        console.log("Error in signup form",error)
        
    }

   }
   



  return (
    <div>
      <section class="bg-neutral-500 dark:bg-gray-900">
  <div class="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" class="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
          {/* <img class="w-8 h-8 mr-2" src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg" alt="logo"> */}
          Sign-Up   
      </a>
      <div class="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Create an account
              </h1>
              <form class="space-y-4 md:space-y-6" action="#" onSubmit={handleSignup}  >
                  <div>
                      <label for="name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name</label>
                      <input type="name" name="name" id="name" 
                      value={signupForm.name} onChange={handleChange}
                      
                      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="john doe " required="" />
                  </div>
                   <div>
                      <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
                      <input type="email" name="email" id="email"
                      value={signupForm.email} onChange={handleChange}
                      
                      
                      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required="" />
                  </div>
                  <div>
                      <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                      <input type="password" name="password" id="password" placeholder="••••••••" 
                      
                      value={signupForm.password} onChange={handleChange}
                      
                      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" />
                  </div>
                  <div>
                      <label for="confirmPassword" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm password</label>
                      <input type="confirmPassword" name="confirmPassword" id="confirmPassword" 
                      value={signupForm.confirmPassword} onChange={handleChange}
                      
                      
                      placeholder="••••••••" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" />
                  </div>
                  
                  <button type="submit" class="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Create an account</button><br />
                  <button type="submit" className="text-white  bg-slate-500 box-border border border-black rounded-2xl hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button><br />
                  <p class="text-sm font-light text-gray-500 dark:text-gray-400">
                      Already have an account? <NavLink to="/login" class="font-medium text-primary-600 hover:underline dark:text-primary-500">Login here</NavLink>
                  </p>
              </form>
          </div>
      </div>
  </div>
</section>
    </div>
  )
}

export default SignUp