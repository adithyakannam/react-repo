import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequest } from "../utils/requestSlice";
import { useEffect } from "react";
const Requests = () => {
  const requests = useSelector((store) => store.request);
  const dispatch = useDispatch();
  const fetchRequest = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/request/received", {
        withCredentials: true,
      });
      console.log(res.data.data);
      dispatch(addRequest(res.data.data));
    } catch (error) {}
  };
  const reviewRequest = async (status, toUserId) => {
    try {
      const res = await axios.post(
        BASE_URL + `/request/review/${status}/${toUserId}`,
        {},
        { withCredentials: true },
      );
      fetchRequest();
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);
  if (!requests || requests.length === 0) {
    return (
      <div className="flex justify-center my-10">
        <h1 className="text-2xl ">No Requests Found</h1>
      </div>
    );
  }
  return (
    requests && (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-12">Connections</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {requests.map((req) => {
            const { firstName, lastName, age, gender, photoUrl } =
              req.fromUserId;
            return (
              <div
                key={req._id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden hover:scale-105 transform duration-300"
              >
                <div className="h-64 overflow-hidden bg-gray-200">
                  <img
                    className="w-full h-full object-cover"
                    src={photoUrl}
                    alt={firstName}
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    {firstName + " " + lastName}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {age && gender && age + " " + gender}
                  </p>
                </div>
                <div className="flex justify-center items-center">
                  <button
                    className="btn btn-active btn-primary m-2"
                    onClick={() => reviewRequest("rejected", req._id)}
                  >
                    Reject
                  </button>
                  <button
                    className="btn btn-active btn-secondary m-2"
                    onClick={() => reviewRequest("accepted", req._id)}
                  >
                    Accept
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )
  );
};

export default Requests;
