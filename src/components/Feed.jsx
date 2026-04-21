import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import { UserCard } from "./UserCard";

const Feed = (user) => {
  // console.log(user);
  const feed = useSelector((store) => store.feed);
  // console.log(feed);
  const dispatch = useDispatch();
  const getFeed = async () => {
    if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });
      // console.log(res.data);
      dispatch(addFeed(res.data.data));
    } catch (error) {}
  };

  useEffect(() => {
    getFeed();
  }, []);

  if (!feed ) {
    return <div>No Feed</div>;
  }

  return (
    feed[0] && (
      <div className="flex justify-center my-5">
        <UserCard user={feed[0]} />
      </div>
    )
  );
};

export default Feed;
