/* eslint-disable react/jsx-pascal-case */
import React, { Fragment, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Input, Popconfirm, Tag, Button } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  LockOutlined,
  UnlockOutlined,
} from "@ant-design/icons";
import {
  layDanhSachnguoiDungAction,
  lockAndUnLockAction,
  xoaNguoiDungAction,
} from "./../../../redux/Actions/QuanLyNguoiDungAction";
import { NavLink } from "react-router-dom";
import { history } from "../../../App";
import Export_Excel from "./../../../components/Excel/Export_Excel";
import { formatDiem } from "../../../utils/formatPrice";
import { debounce } from "lodash";

export default function User(props) {
  const { listUser } = useSelector((state) => state.QuanLyNguoiDungReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(layDanhSachnguoiDungAction());
  }, [dispatch]);

  const confirm = (id, status) => {
    if (status === "Unlock") {
      dispatch(lockAndUnLockAction(id, { isBlock: 0 }));
    } else {
      dispatch(lockAndUnLockAction(id, { isBlock: 1 }));
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      sorter: (a, b) => a.id - b.id,
      render: (text) => (
        <Tag color="blue" className="font-bold !rounded-lg">
          {text}
        </Tag>
      ),
      defaultSortOrder: "descend",
      width: "8%",
      align: "center",
    },
    {
      title: "Email",
      dataIndex: "email",
      width: "20%",
      render: (text) => <span className="font-semibold">{text}</span>,
    },
    {
      title: "Tên",
      dataIndex: "userName",
      key: "userName",
      sorter: (a, b) => a.userName.localeCompare(b.userName),
      sortDirections: ["descend"],
      width: "15%",
      render: (text) => <span className="text-blue-500">{text}</span>,
    },
    {
      title: "Số Điện Thoại",
      dataIndex: "phoneNumber",
      width: "15%",
      align: "center",
      render: (text) => {
        const formatPhoneNumber = (phone) => {
          if (!phone) return "Chưa cập nhật";
          return phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
        };
        return (
          <Tag
            color={text ? "blue" : "red"}
            className="font-medium !rounded-lg "
          >
            {formatPhoneNumber(text)}
          </Tag>
        );
      },
    },
    {
      title: "Điểm Tích Lũy",
      dataIndex: "points",
      render: (text) => (
        <Tag color="green" className="font-bold !rounded-lg">
          {formatDiem(text)}
        </Tag>
      ),
      width: "12%",
      align: "center",
    },
    {
      title: "Quyền",
      dataIndex: "typeUser",
      render: (text, user) => (
        <Tag color="blue" className="uppercase !rounded-lg">
          {user.type_user.type}
        </Tag>
      ),
      width: "10%",
      align: "center",
    },
    {
      title: "Trạng Thái",
      dataIndex: "isBlock",
      render: (text, user) => {
        if (user.isBlock) {
          return (
            <Popconfirm
              placement="top"
              title="Bạn có muốn mở khóa tài khoản này?"
              onConfirm={() => confirm(user.id, "Unlock")}
              okText="Yes"
              cancelText="No"
            >
              <Tag
                color="red"
                className="!flex !items-center !justify-center !rounded-lg gap-1 cursor-pointer "
              >
                <LockOutlined /> Khóa
              </Tag>
            </Popconfirm>
          );
        } else {
          return (
            <Popconfirm
              placement="top"
              title="Bạn có muốn khóa tài khoản này?"
              onConfirm={() => confirm(user.id, "lock")}
              okText="Yes"
              cancelText="No"
            >
              <Tag
                color="green"
                className="!flex !items-center !justify-center !rounded-lg gap-1 cursor-pointer"
              >
                <UnlockOutlined /> Hoạt Động
              </Tag>
            </Popconfirm>
          );
        }
      },
      width: "12%",
      align: "center",
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      width: "15%",
      align: "center",
      render: (text, user) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/Users/Edit/${user.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <div
            onClick={() => {
              if (window.confirm("Bạn có muốn xóa người dùng này?")) {
                dispatch(xoaNguoiDungAction(user.id));
              }
            }}
            className="text-red-500 hover:text-red-700 cursor-pointer"
          >
            <DeleteOutlined className="text-lg" />
          </div>
        </div>
      ),
    },
  ];

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(layDanhSachnguoiDungAction(value));
    }, 500),
    [dispatch]
  );

  const handleSearch = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  const { Search } = Input;

  const dataExport = listUser.map((user) => ({
    Tên: user.userName,
    Email: user.email,
    Phone: user.phoneNumber,
    Trạng_Thái: user.isBlock ? "Khóa" : "Hoạt Động",
    Loại_Tai_Khoản: user.type_user.nameType,
  }));

  return (
    <Fragment>
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ TÀI KHOẢN
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          id="addUser"
          onClick={() => {
            history.push("/Admin/Users/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Tài Khoản
        </button>
        <Export_Excel csvData={dataExport} fileName={"user"} />
      </div>
      <div className="mx-36 my-3">
        <Search
          placeholder="Nhập tên người dùng"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
        />
      </div>
      <div className="mx-10">
        <p className="text-red-500 mx-5">
          * Nhấn 2 lần vào tên người dùng để xem lịch sử đặt vé và combo bỏng
          nước đã mua
        </p>
        <Table
          onRow={(record) => ({
            onDoubleClick: () => history.push(`/Admin/Tickets/${record.id}`),
          })}
          columns={columns}
          dataSource={listUser}
          rowKey="id"
          bordered
          pagination={{ pageSize: 10 }}
        />
      </div>
    </Fragment>
  );
}
