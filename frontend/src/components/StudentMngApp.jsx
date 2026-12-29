import React from 'react'
import AddStudent from './AddStudent'
import axios from "axios"
import { useState } from 'react'
import { useEffect } from 'react'
import StudentRecords from './StudentRecords'




const StudentMngApp = () => {

  const[students,setStudents]=useState([])

  async function addStudnt(studData) {
    try {
        const response = await axios.post(
            "http://localhost:5000/api/students/add",
            studData
        )

        alert("Student added successfully")

        await getStudents()

        return true

    } catch (error) {
        console.log("Add student error:", error.response?.data || error)

        alert(error.response?.data?.message || "Failed to add student")

        return false
    }
}
  async function getStudents() {
    try {
const response = await axios.get(
        "http://localhost:5000/api/students"
      )
    setStudents(response.data)
    } catch (error) {
     console.log(error)
      
    }
  }
  async function deleteStudent(id) {
  try {
    await axios.delete(
      `http://localhost:5000/api/students/${id}`
    )
    alert("Student deleted successfully")

            getStudents()

  } catch (error) {
    console.log(error)

            alert("Failed to delete student")
  }
  
}
useEffect(()=>{
  getStudents()
},[])
  return (

    <div className='flex justify-between gap-4'>
      <AddStudent addStudnt={addStudnt}/>
      <StudentRecords deleteStudent={deleteStudent} getStudents={getStudents} allStudents={students}/>

      

    </div>
  )
}



export default StudentMngApp
