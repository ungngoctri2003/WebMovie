import React, { useEffect, Fragment, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  layDanhSachCumRapAction,
  xoaCumRapAction,
} from "../../../redux/Actions/QuanLyCumRapAction";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { Input, Table, Tag, Button, Popconfirm } from "antd";
import { history } from "../../../App";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import { debounce } from "lodash";

export default function GroupCinema(props) {
  const dispatch = useDispatch();
  const { lstGroupCinemas } = useSelector((state) => state.QuanLyCumRapReducer);

  useEffect(() => {
    dispatch(layDanhSachCumRapAction());
  }, [dispatch]);

  const columns = [
    {
      title: "ID",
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
      title: "Tên Cụm Rạp",
      dataIndex: "groupName",
      key: "groupName",
      sorter: (a, b) => a.groupName.localeCompare(b.groupName),
      sortDirections: ["descend"],
      width: "25%",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
    },
    {
      title: "Logo",
      dataIndex: "logo",
      render: (text, cumRap) => (
        <div className="flex justify-center">
          <img
            style={{
              width: 80,
              height: 80,
              borderRadius: "8px",
              objectFit: "cover",
              border: "1px solid #ddd",
            }}
            src={`${DOMAIN_STATIC_FILE}${cumRap.logo}`}
            alt={cumRap.logo}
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
      title: "Hành Động",
      dataIndex: "id",
      width: "10%",
      align: "center",
      render: (text, cumRap) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/GroupCinemas/Edit/${cumRap.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="!text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có chắc muốn xóa cụm rạp này?"
            onConfirm={() => dispatch(xoaCumRapAction(cumRap.id))}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="!text-lg !text-red-500 hover:text-red-700 cursor-pointer" />
          </Popconfirm>
        </div>
      ),
    },
  ];

  const { Search } = Input;

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(layDanhSachCumRapAction(value));
    }, 500),
    [dispatch]
  );

  const handleSearch = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  return (
    <Fragment>
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ CỤM RẠP CHIẾU
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/GroupCinemas/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Cụm Rạp
        </button>
        <Search
          placeholder="Nhập tên cụm rạp"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
          style={{ width: 400 }}
        />
      </div>
      <div className="mx-10">
        <Table
          columns={columns}
          dataSource={lstGroupCinemas}
          rowKey="id"
          bordered
          pagination={{ pageSize: 5 }}
        />
      </div>
    </Fragment>
  );
}
