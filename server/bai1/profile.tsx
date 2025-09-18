import React from "react";
import { useSelector, TypedUseSelectorHook } from "react-redux";
import { RootState } from "./store";

// Tạo hook selector có type rõ ràng
const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector;

const Profile: React.FC = () => {
  const user = useTypedSelector((state) => state.user);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ marginBottom: "10px" }}>Thông tin cá nhân</h2>
      <table style={{ borderCollapse: "collapse" }}>
        <tbody>
          <tr>
            <td style={{ padding: "6px 12px", fontWeight: "bold" }}>Id:</td>
            <td style={{ padding: "6px 12px" }}>{user.id}</td>
          </tr>
          <tr>
            <td style={{ padding: "6px 12px", fontWeight: "bold" }}>Họ và tên:</td>
            <td style={{ padding: "6px 12px" }}>{user.userName}</td>
          </tr>
          <tr>
            <td style={{ padding: "6px 12px", fontWeight: "bold" }}>Giới tính:</td>
            <td style={{ padding: "6px 12px" }}>{user.gender}</td>
          </tr>
          <tr>
            <td style={{ padding: "6px 12px", fontWeight: "bold" }}>Ngày sinh:</td>
            <td style={{ padding: "6px 12px" }}>{user.dateBirth}</td>
          </tr>
          <tr>
            <td style={{ padding: "6px 12px", fontWeight: "bold" }}>Địa chỉ:</td>
            <td style={{ padding: "6px 12px" }}>{user.address}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Profile;
