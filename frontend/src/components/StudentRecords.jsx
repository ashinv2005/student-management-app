
import React from 'react'
import { Certificate } from 'lucide-react'

const StudentRecords = ({deleteStudent, getStudents, allStudents }) => {

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 w-full">

            <div className='flex justify-between'>

                <div className='text-xl font-semibold'>
                    <h2>Student Records</h2>
                    <p className='text-sm text-gray-500'>
                        Manage all registered students
                    </p>
                </div>

                <div className='flex items-center w-fit gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-md'>
                    <Certificate size={20} />
                    <p className='font-semibold'>{allStudents.length}</p>
                </div>

            </div>

            <div className='overflow-x-auto'>
                <table className='w-full'>

                    <thead>
                        <tr className='text-gray-500 bg-gray-50'>
                            <th className='p-4 text-left'>Students</th>
                            <th className='p-4 text-left'>Email</th>
                            <th className='p-4 text-left'>Phone</th>
                            <th className='p-4 text-left'>Age</th>
                            <th className='p-4 text-left'>Course</th>
                            <th className='p-4 text-left'>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {allStudents.map((item) => (

                            <tr key={item._id} className='border-b border-gray-200'>

                                <td className='p-4'>{item.name}</td>
                                <td className='p-4'>{item.email}</td>
                                <td className='p-4'>{item.phone}</td>
                                <td className='p-4'>{item.age}</td>
                                <td className='p-4'>{item.course}</td>

                                <td className='p-4'>
                                    <button
                                        onClick={() => deleteStudent(item._id)}
                                        className='bg-red-500 text-white px-3 py-1 rounded-md'
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    )
}

export default StudentRecords
