import { useEffect, useState } from "react";
import { baseUrl } from "../../../common/constant";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import { Search } from "react-feather";

const UsersTab = () => {
  const [users, setUsers] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");


  const { token } = useAuth()

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(`${baseUrl}/user/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(data.users);
      console.log(data)
    } catch (err) {
      console.error(err);
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 shrink-0">
        <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-xl px-2 py-1">
          <input
            type="text"
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-2 py-1 text-lg bg-transparent focus:outline-none"
          />
          <Search size={20} className="text-gray-500 mr-2" />
        </div>
      </div>

      <div className="overflow-y-auto pr-3 space-y-4 grow mt-2 custom-scrollbar">
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          users.map((user: any) => (
            <div
              key={user._id}
              className="bg-white rounded-xl shadow px-6 py-4 flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-bold">
                  {user.firstName} {user.lastName}
                </h3>
                <p className="text-sm text-gray-600">{user.email}</p>
                {user.role && (
                  <p className="text-sm text-blue-600 font-semibold">
                    {user.role}
                  </p>
                )}

                <p className="text-xs text-gray-400 mt-1">
                  Joined:{" "}
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>

              {/* <div className="flex gap-4">
                <button
                  className="text-yellow-600 font-semibold px-8 py-4 border border-yellow-500 cursor-pointer rounded-lg hover:shadow-[0_0_15px_rgba(234,179,8,0.6)] transition-shadow"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    setUserToDelete(user);
                    setShowConfirmModal(true);
                    setConfirmInput("");
                  }}
                  className="text-red-500 font-semibold px-8 py-4 border border-red-500 cursor-pointer rounded-lg hover:shadow-[0_0_15px_rgba(239,68,68,0.6)] transition-shadow"
                >
                  Delete
                </button>
              </div> */}
            </div>
          ))
        )}
      </div>
    </div>



  )
}

export default UsersTab