import React, { Component } from 'react'

export class App extends Component {
  render() {
    return (
 <div className="max-w-sm mx-auto bg-white shadow-lg rounded-xl overflow-hidden p-6 hover:scale-105 duration-300">
      <img
        className="w-32 h-32 rounded-full mx-auto"
        src="https://i.pravatar.cc/300"
        alt="Profile"
      />
      <div className="text-center mt-4">
        <h2 className="text-xl font-semibold text-gray-800">Shivani Sharma</h2>
        <p className="text-sm text-gray-500">Full Stack Developer</p>
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition">
          Follow
        </button>
        <button className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
          Message
        </button>
      </div>
    </div>    )
  }
}

export default App