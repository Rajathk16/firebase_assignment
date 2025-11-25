"use client";
import { useState } from "react";
import { createAccount } from "./core/auth";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
 const router = useRouter();
  return (
    <>
      <div className="bg-black min-h-screen w-full flex flex-col items-center justify-center">
        <input
          type="email"
          placeholder="abc@gmail.com"
          className="w-[400px] bg-white p-4 text-black"
          onChange={(event) => setEmail(event.target.value)}
          required
         
        />
        <input
          type="password"
          placeholder="XXXXX"
          className="w-[400px] bg-white p-4 text-black"
          onChange={(event) => setPassword(event.target.value)}
          required
          
        />

        <button
          onClick={async (event) => {
            await createAccount(email, password);
            alert("Account created! Check your email for verification.");
            router.push("/signin");
          }}
          className="bg-red-500  text-white hover:bg-white hover:text-black w-[200px] p-4 mt-5 rounded-2xl"
          
        >
          Sign Up
        </button>
        <button
          onClick={async (event) => {
            router.push("/signin");
          }}
          className="bg-red-500  text-white hover:bg-white hover:text-black w-[200px] p-4 mt-5 rounded-2xl"

        >
          Already have an account? Sign In
        </button>
      </div>
    </>
  );
}