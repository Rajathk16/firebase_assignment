import { database } from "./firebase";
import {doc,setDoc,getDocs,collection,query,where,deleteDoc, getDoc} from 'firebase/firestore'

export async function addEvent(event){
    try{
        await setDoc(doc(database,"Events",event.id),event);
    }catch(exception){
        console.log(JSON.stringify(exception))
    }
}

export async function fetchEvents(){
    //collection reference
    const eventCollectionRef = collection(database,"Events")
    //Query condition
    // where query with relational operators (==, > , < , !=, >=,<=)
    const q = query(eventCollectionRef);

    const events = await getDocs(q);
    // events.forEach((document)=> {
    //     console.log(JSON.stringify(document.data()));
    // })
    return events.docs;
}

export async function deleteEvent(id,fee){


const eventCollectionRef = collection(database,"Events")

    //multiple document Delete
    const q = query(eventCollectionRef,where('fee','==',fee));
    const events = await getDocs(q);
    events.forEach(async (event)=> {
        await deleteDoc(doc(database,"Events",event.id))
    })

    //Single document Delete
    // await deleteDoc(doc(database,"Events",id))

}
