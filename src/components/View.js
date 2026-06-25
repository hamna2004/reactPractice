function View({viewUser, setviewUser}) {
    return (
        <div className="p-8 max-w-7xl mx-auto font-sans">
        {/* Profile Heading */}
        <h1 className="text-3xl font-semibold text-emerald-800 mb-6">Student Profile</h1>
        
        {/* Dark Container Card */}
        <div className="bg-[#24252a] text-white p-6 rounded-md shadow-md">
          <h2 className="text-2xl font-bold mb-4">Name: {viewUser.name}</h2>
          <p className="text-gray-300 mb-2 text-sm">Email: {viewUser.email}</p>
          <p className="text-gray-300 mb-2 text-sm">Username: {viewUser.username}</p>
          <p className="text-gray-300 mb-4 text-sm">Phone: {viewUser.phone}</p>
          
          {/* Formats the nested address object explicitly into text */}
          <p className="text-gray-300 text-xs font-mono bg-neutral-900 p-3 rounded tracking-wide leading-relaxed">
            Address: {JSON.stringify(viewUser.address)}
          </p>
        </div>

        {/* Back button clears out the selection state to return to table */}
        <button 
          onClick={() => setviewUser(null)} 
          className="mt-4 px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded text-sm transition"
        >
          Back
        </button>
      </div>
    )
}

export default View;