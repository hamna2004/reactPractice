

function StudentDashBoard({users, deleteButton, viewButton, editButton}) {
    return (
        <div className="p-8 max-w-7xl mx-auto font-sans">
      {/* Dashboard Title */}
      <h1 className="text-3xl font-semibold text-emerald-800 mb-6">Student Dashboard</h1>
      
      {/* Table Container */}
      <div className="overflow-x-auto shadow-sm border rounded-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white border-b text-sm text-gray-700">
              <th className="p-3 font-semibold text-blue-600">#</th>
              <th className="p-3 font-semibold text-blue-600">Name</th>
              <th className="p-3 font-semibold text-blue-600">Email</th>
              <th className="p-3 font-semibold text-cyan-500">Username</th>
              <th className="p-3 font-semibold text-amber-500">Phone</th>
              <th className="p-3 font-semibold text-gray-800">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr 
                key={user.id} 
                /* This line handles the alternating soft green/blue row colors */
                className={`text-sm text-gray-800 border-b ${index % 2 === 0 ? 'bg-emerald-50/40' : 'bg-cyan-50/30'}`}
              >
                <td className="p-3">{user.id}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.username}</td>
                <td className="p-3">{user.phone}</td>
                <td className="p-3 space-x-1">
                  {/* Placeholders for Action Buttons */}
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 text-xs rounded transition" onClick={() => editButton(user)}>
                    Edit
                  </button>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 text-xs rounded transition" onClick={() => deleteButton(user.id)}>
                    Delete
                  </button>
                  <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-2.5 py-1 text-xs rounded transition" onClick={() => viewButton(user)}>
                    View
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

export default StudentDashBoard;