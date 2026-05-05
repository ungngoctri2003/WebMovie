import React, { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  LayDanhSachLoaiNguoiDungAction,
  xoaLoaiNguoiDungAction,
} from "./../../../redux/Actions/QuanLyLoaiNguoiDungAction";
import { Table, Button, Input, Tag, Popconfirm } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { history } from "./../../../App";
import { NavLink } from "react-router-dom";
import { debounce } from "lodash";

export default function TypeUser(props) {
  const { lstType } = useSelector((state) => state.QuanLyLoaiNguoiDungReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(LayDanhSachLoaiNguoiDungAction());
  }, [dispatch]);

  const columns = [
    {
      title: "Mã",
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
      title: "Loại Tài Khoản",
      dataIndex: "type",
      width: "20%",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
    },
    {
      title: "Tên Loại",
      dataIndex: "nameType",
      width: "20%",
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      width: "10%",
      align: "center",
      render: (text, userType) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/TypeUsers/Edit/${userType.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có muốn xóa Loại Người Dùng này?"
            onConfirm={() => dispatch(xoaLoaiNguoiDungAction(userType.id))}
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
      dispatch(LayDanhSachLoaiNguoiDungAction(value));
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
        QUẢN LÝ LOẠI NGƯỜI DÙNG
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/TypeUsers/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Banner
        </button>
        <Search
          placeholder="Nhập tên loại người dùng"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
          style={{
            width: 400,
            borderRadius: 20,
          }}
        />
      </div>
      <Table
        columns={columns}
        dataSource={lstType}
        rowKey="id"
        bordered
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
