export default function Edit({editUser, setEditUser, submitButton}) {
    return (
        <div className="p-8 max-w-7xl mx-auto font-sans border-t mt-4">
          <form key={editUser.id} onSubmit={submitButton} className="max-w-xl space-y-4">

            <h3 className="text-lg font-medium text-gray-700">Edit Student Details</h3>
            
            <div>

              <label className="block text-sm text-gray-600 mb-1">Name:</label>
              <input type="text" name="name" defaultValue={editUser.name} 
                className="p-2 border rounded text-sm outline-none"/>

              <label className="block text-sm text-gray-600 mb-1">Email:</label>
              <input type="email" name="email" defaultValue={editUser.email}
                className="p-2 border rounded text-sm outline-none"/>

              <label className="block text-sm text-gray-600 mb-1">User Name:</label>
              <input type="text" name="username" defaultValue={editUser.username}
                className="p-2 border rounded text-sm outline-none"/>

              <label className="block text-sm text-gray-600 mb-1">Phone:</label>
              <input type="text" name="phone" defaultValue={editUser.phone}
                className="p-2 border rounded text-sm outline-none"/>

            </div>

            <div className="space-x-2">
              <button type="submit" className="px-4 py-1.5 bg-emerald-700 text-white text-sm rounded font-medium">
                Save Changes
              </button>
              <button type="button" onClick={() => setEditUser(null)} className="px-4 py-1.5 bg-gray-400 text-white text-sm rounded font-medium">
                Cancel
              </button>
            </div>

          </form>
        </div>
    )
}
// we use key= edit User.id. This forces React to completely reset the form with the new student's data whenever we click "Edit" on a different row 
