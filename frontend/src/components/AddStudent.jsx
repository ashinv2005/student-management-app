
import React, { useState } from "react";
import { UserPlus, User, Mail, Phone, MapPin, GraduationCap, Calendar } from "lucide-react";

const Addstudent = ({ addStudnt }) => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [age, setAge] = useState("")
    const [course, setCourse] = useState("")
    const [address, setAddress] = useState("")

async function handleSubmit(e) {
    e.preventDefault()

    const studData = {
        name,
        email,
        phone,
        age,
        course,
        address
    }

    const success = await addStudnt(studData)

    if (success) {
        setName("")
        setEmail("")
        setPhone("")
        setAge("")
        setCourse("")
        setAddress("")
    }
}

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 w-full max-w-md">

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">

                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                    <UserPlus size={25} />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800">
                        Add New Student
                    </h2>

                    <p className="text-sm text-gray-500">
                        Enter student details below
                    </p>
                </div>

            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Student Name
                    </label>

                    <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-400" size={18} />

                        <input
                            type="text"
                            placeholder="Enter full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                    </label>

                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-400" size={18} />

                        <input
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Phone and Age */}
                <div className="grid grid-cols-2 gap-3">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone
                        </label>

                        <div className="relative">
                            <Phone className="absolute left-3 top-3 text-gray-400" size={18} />

                            <input
                                type="tel"
                                placeholder="Phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg pl-9 pr-2 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Age
                        </label>

                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />

                            <input
                                type="number"
                                placeholder="Age"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-lg pl-9 pr-2 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                </div>

                {/* Course */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Course
                    </label>

                    <div className="relative">
                        <GraduationCap className="absolute left-3 top-3 text-gray-400" size={19} />

                        <select
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Choose a course</option>
                            <option value="MERN">MERN Stack</option>
                            <option value="Python">Python Full Stack</option>
                            <option value="Java">Java Full Stack</option>
                            <option value="Flutter">Flutter</option>
                        </select>
                    </div>
                </div>

                {/* Address */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                    </label>

                    <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />

                        <input
                            type="text"
                            placeholder="Enter address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition duration-200 shadow-sm"
                >
                    <UserPlus size={19} />
                    Add Student
                </button>

            </form>

        </div>
    )
}

export default Addstudent
