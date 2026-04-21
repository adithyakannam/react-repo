import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connection = () => {
  const connections = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  const fetchUserConnection = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log(res.data.data);
      dispatch(addConnections(res?.data?.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUserConnection();
  }, []);
  console.log(connections);
  if (!connections || connections.length === 0) {
    return (
      <div className="flex justify-center my-10">
        <h1 className="text-2xl ">No Connections Found</h1>
      </div>
    );
  }
  return (
    connections && (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-12">Connections</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {connections.map((connection) => (
            <div
              key={connection._id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden hover:scale-105 transform duration-300"
            >
              <div className="h-64 overflow-hidden bg-gray-200">
                <img
                  className="w-full h-full object-cover"
                  src={connection.photoUrl}
                  alt={connection.firstName}
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {connection.firstName + " " + connection.lastName}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">{connection.about}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  );
};

export default Connection;
