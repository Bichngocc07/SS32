import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../bai2";
import { deleteUser } from "./userSlice";

const ListUser: React.FC = () => {
  const users = useSelector((state: RootState) => state.users);
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = (id: number) => {
    dispatch(deleteUser(id));
  };

  const handleEdit = (id: number) => {
    alert(`Chức năng sửa user có id = ${id}`);
    // sau này có thể mở form edit
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Danh sách người dùng</h2>
      <table
        border={1}
        cellPadding={8}
        style={{ borderCollapse: "collapse", width: "100%", textAlign: "left" }}
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.userName}</td>
              <td>{user.gender}</td>
              <td>{user.dateBirth}</td>
              <td>{user.address}</td>
              <td>
                <button onClick={() => handleEdit(user.id)}>Sửa</button>
                <button
                  onClick={() => handleDelete(user.id)}
                  style={{ marginLeft: "8px" }}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListUser;
