"use client"
import React, { useState } from 'react'
import { addEvent, fetchEvents } from '../core/eventLogic'
import { useRouter } from "next/navigation";
export default function CreateEventPage() {
  const [event, setEvent] = useState({
    id: '',
    name: '',
     Teamname: '',
      TeamLeader: '',
    fee: 0,
    category: '',
    Team_Members: 0
  })

  const handleChange = (e) => {
    const { name, value } = e.target
  
    setEvent({ ...event, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    console.log("Event Submitted:", event)
    await addEvent(event)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Create Event</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Event ID</label>
          <input
            type="text"
            name="id"
            value={event.id}
            onChange={(event)=> {
                setEvent({...event,id:event.target.value})
            }}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter event ID"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Event Name</label>
          <input
            type="text"
            name="name"
            value={event.name}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter event name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Team Name</label>
          <input
            type="text"
            name="Teamname"
            value={event.Teamname}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter team name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Team Leader</label>
          <input
            type="text"
            name="TeamLeader"
            value={event.TeamLeader}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter team leader"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Fee (₹)</label>
          <input
            type="number"
            name="fee"
            value={event.fee}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <input
            type="text"
            name="category"
            value={event.category}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter category"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Team Members</label>
          <input
            type="number"
            name="Team_Members"
            value={event.Team_Members}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all"
        >
          Submit
        </button>

      </form>
        <button
          onClick={async (event)=> fetchEvents()}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all"
        >
          Get Events
        </button>
    </div>
  )
}