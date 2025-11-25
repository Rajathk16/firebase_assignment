"use client";
import { useState } from "react";
import { loginWithEmail } from "../core/auth";

import { useRouter } from "next/navigation";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const router = useRouter();
  return (
    <>
      <div className="bg-black min-h-screen w-full flex flex-col items-center justify-center">
        <input
          type="email"
          placeholder="abc@gmail.com"
          className="w-[400px] bg-white p-4 text-black"
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          type="password"
          placeholder="XXXXX"
          className="w-[400px] bg-white p-4 text-black"
          onChange={(event) => setPassword(event.target.value)}
        />

         <button
        onClick={async () => {
          try {
            console.log(email, password);
            await loginWithEmail(email, password);
            alert("Account logged in!");
            router.push("/dashboard");
          } catch (error) {
            console.error("Login failed:", error);
            alert("Failed to login. Check your credentials.");
          }
        }}
        className="bg-red-500 hover:bg-white hover:text-black w-[200px] p-4 mt-5 rounded-lg"
      >
        Sign In
      </button>
       <button
        onClick={async () => {
         
            
            router.push("/");
          
        }}
        className="bg-red-500 hover:bg-white hover:text-black w-[200px] p-4 mt-5 rounded-lg"
      >
        New user? Sign Up
      </button>
      
      </div>
    </>
  );
}