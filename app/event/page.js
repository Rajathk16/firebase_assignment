"use client";
import React, { useState, useEffect } from "react";
import { deleteEvent, fetchEvents } from "../core/eventLogic";
import { collection, onSnapshot } from "firebase/firestore";
import { database } from "../core/firebase";
import { useRouter } from "next/navigation";
//Snapchat != Snapshot
//Snapshot = Latest state of the database is Snapshot

export default function Events() {
  const [events, setEvents] = useState([]);
  const [event, setEvent] = useState({
    id: '',
    name: '',
    Teamname: '',
    TeamLeader: '',
    fee: 0,
    category: '',
    Team_Members: 0
  });
 const router = useRouter();
  useEffect(() => {
  

    const eventRef = collection(database, "Events");
    const unsubcribe = onSnapshot(eventRef, (eventSnapshot) => {
      const temp = eventSnapshot.docs.map((event) => ({
        ...event.data(),
        id: event.id,
      }));
      setEvents(temp);
    });

    return () => unsubcribe();
  }, []);

  const handleFetch = async () => {
    const result = await fetchEvents();
    const temp = result.map((event) => ({
      ...event.data(),
      id: event.id,
    }));
    setEvents(temp);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6 text-center text-gray-800">
          Event List
        </h1>

        { <button
           onClick={async () => {
         
            
            router.push("/register");
          
        }}
          className="block mx-auto mb-8 bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition-all"
        >
          Register for your Events
        </button> }

        {events.length === 0 ? (
          <p className="text-center text-gray-500">
           These are some events ...
          </p>
        ) : (
          <div className="flex flex-wrap gap-6 justify-center">
            {events.slice(0, 4).map((event) => (
              <div
                key={event.id}
                className="bg-white border border-gray-100 shadow-md rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all flex items-center space-x-4"
              >
                <div className="flex flex-col space-y-2">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {event.name}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    ID: {event.id}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Category: {event.category}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Team Name: {event.Teamname}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Team Leader: {event.TeamLeader}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Max Team Members: {event.Team_Members}
                  </p>
                  <p className="text-lg font-medium text-green-600">
                    Fees: ₹{event.fee}
                  </p>
                  <button
                    onClick={async (e) => {
                      await deleteEvent(event.id, event.fee);
                      handleFetch();
                    }}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all"
                  >
                    DELETE
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
     
<div className="mt-16">
  <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
    Event Overview
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {events.slice(0, 4).map((event) => (
      <div
        key={event.id}
        className="bg-white shadow-md rounded-xl p-5 border border-gray-100"
      >
        <img
          src={event.image || "https://plus.unsplash.com/premium_photo-1682125090365-58de6dbf8143?fm=jpg&q=60&w=3000"}
          className="w-full h-40 object-cover rounded-lg mb-4"
        />

        <p className="text-gray-600 text-sm">ID: {event.id}</p>

        <h3 className="text-lg font-semibold text-gray-900 mt-1">
          {event.name}
        </h3>

        <p className="text-gray-600 text-sm mt-1">
          Max Team Size: {event.Team_Members}
        </p>

        <p className="text-green-600 font-medium mt-2">
          Fee: ₹{event.fee}
        </p>
      </div>
    ))}
  </div>
</div>

 </div>
    </div>
  );
}
      
  
