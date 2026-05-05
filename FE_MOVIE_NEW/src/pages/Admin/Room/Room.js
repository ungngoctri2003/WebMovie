import React, { useCallback, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  layDanhSachPhongAction,
  xoaPhongAction,
} from "../../../redux/Actions/QuanLyPhongAction";
import { Table, Button, Input, Tag, Popconfirm } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { history } from "./../../../App";
import { NavLink } from "react-router-dom";
import { debounce } from "lodash";

export default function Room(props) {
  const dispatch = useDispatch();
  const { lstPhong } = useSelector((state) => state.QuanLyPhongReducer);

  useEffect(() => {
    dispatch(layDanhSachPhongAction());
  }, [dispatch]);

  const columns = [
    {
      title: "Mã Phòng",
      dataIndex: "id",
      sorter: (a, b) => a.id - b.id,
      defaultSortOrder: "descend",
      width: "10%",
      align: "center",
      render: (text) => (
        <Tag className="!rounded-lg" color="blue">
          {text}
        </Tag>
      ),
    },
    {
      title: "Tên Phòng",
      dataIndex: "roomName",
      key: "roomName",
      sorter: (a, b) => a.roomName.localeCompare(b.roomName),
      sortDirections: ["descend"],
      width: "20%",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
    },
    {
      title: "Thuộc Rạp",
      dataIndex: "cinema_room",
      render: (text, room) => (
        <span className="text-gray-600">{text.name}</span>
      ),
      width: "20%",
      align: "center",
    },
    {
      title: "Số lượng ghế",
      dataIndex: "maxSeat",
      sorter: (a, b) => a.maxSeat - b.maxSeat,
      width: "15%",
      align: "center",
      render: (text) => (
        <Tag className="!rounded-lg" color="green">
          {text}
        </Tag>
      ),
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      width: "20%",
      align: "center",
      render: (text, room) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/Rooms/Edit/${room.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có muốn xóa phòng này?"
            onConfirm={() => dispatch(xoaPhongAction(room.id))}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="!text-red-500 !hover:text-red-700 cursor-pointer text-lg" />
          </Popconfirm>
        </div>
      ),
    },
  ];

  const { Search } = Input;

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(layDanhSachPhongAction(value));
    }, 500),
    [dispatch]
  );

  const handleSearch = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  return (
    <div className="mt-5">
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ PHÒNG
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/Rooms/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Phòng
        </button>
        <Search
          placeholder="Nhập tên phòng"
          enterButton="Search"
          allowClear
          size="large"
          onChange={handleSearch}
          style={{ width: 400 }}
        />
      </div>
      <Table
        columns={columns}
        dataSource={lstPhong}
        rowKey="id"
        bordered
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
