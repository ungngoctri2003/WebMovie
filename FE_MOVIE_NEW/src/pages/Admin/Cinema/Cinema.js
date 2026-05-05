import React, { useCallback, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { layDanhSachRapChieuAction } from "../../../redux/Actions/QuanLyRapChieuAction";
import { Table, Button, Input, Tag, Popconfirm } from "antd";
import _, { debounce } from "lodash";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { history } from "./../../../App";
import { NavLink } from "react-router-dom";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import { xoaRapChieuAction } from "./../../../redux/Actions/QuanLyRapChieuAction";

export default function Cinema(props) {
  const { lstRapChieu } = useSelector((state) => state.QuanLyRapChieuReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(layDanhSachRapChieuAction());
  }, [dispatch]);

  const columns = [
    {
      title: "Mã Rạp",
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
      title: "Logo",
      dataIndex: "logo",
      render: (text, rap) => (
        <div className="flex justify-center">
          <img
            style={{
              width: 80,
              height: 80,
              borderRadius: "8px",
              objectFit: "cover",
              border: "1px solid #ddd",
            }}
            src={`${DOMAIN_STATIC_FILE}${rap.logo}`}
            alt={rap.logo}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null;
              currentTarget.src = `https://via.placeholder.com/80`;
            }}
          />
        </div>
      ),
      width: "15%",
      align: "center",
    },
    {
      title: "Tên Rạp",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortDirections: ["descend"],
      render: (text, rap) => (
        <span className="font-medium text-gray-700">
          {_.truncate(rap.name, { length: 30, separator: " " })}
        </span>
      ),
      width: "20%",
    },
    {
      title: "Thuộc Cụm Rạp",
      dataIndex: "group",
      render: (text, rap) => (
        <span className="text-gray-600">
          {_.truncate(rap.group.groupName, { length: 30, separator: " " })}
        </span>
      ),
      width: "20%",
    },
    {
      title: "Địa điểm",
      dataIndex: "address",
      render: (text, rap) => (
        <span className="text-gray-600">
          {_.truncate(rap.address, { length: 40, separator: " " })}
        </span>
      ),
      width: "25%",
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      align: "center",
      render: (text, rap) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/Cinemas/Edit/${rap.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có chắc muốn xóa Rạp Chiếu này?"
            onConfirm={() => dispatch(xoaRapChieuAction(rap.id))}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="!text-red-500 hover:text-red-700 cursor-pointer text-lg" />
          </Popconfirm>
        </div>
      ),
      width: "15%",
    },
  ];

  const { Search } = Input;

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(layDanhSachRapChieuAction(value));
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
        QUẢN LÝ RẠP CHIẾU
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/Cinemas/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Rạp
        </button>
        <Search
          placeholder="Nhập tên rạp chiếu"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
          style={{ width: 400 }}
        />
      </div>
      <Table
        columns={columns}
        dataSource={lstRapChieu}
        rowKey="id"
        bordered
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
}
