import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllUsers, fetchUserById } from "../../Features/User/UserSlice";

function User() {
  const { users, status, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUserById(2))
    console.log(dispatch(fetchUserById(2)))
  }, [dispatch]);

  return (
    <>
      <h2>User List</h2>

      {status === "loading" && <p>Loading users...</p>}
      {status === "failed" && <p>Error: {error}</p>}

      <ul>
        {users && users.length > 0 ? (
          users.map((user) => (
            <li key={user.id}>
              <strong>Username:</strong> {user.username}
            </li>
          ))
        ) : (
          status === "succeeded" && <p>{users.name.firstname}</p>
        )}
      </ul>
    </>
  );
}

export default User;
