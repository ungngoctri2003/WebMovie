import React, { useCallback, useEffect, useRef } from "react";
import { Table, Button, Input, Tag, Popconfirm } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { history } from "./../../../App";
import moment from "moment";
import momentTimezone from "moment-timezone"; // Import thêm moment-timezone
import _, { debounce } from "lodash";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  layDanhSachLichChieuAction,
  xoaLichChieuAction,
} from "../../../redux/Actions/QuanLyLichChieuAction";

export default function ShowTime(props) {
  const dispatch = useDispatch();
  const { lstShowTime } = useSelector((state) => state.QuanLyLichChieuReducer);

  useEffect(() => {
    dispatch(layDanhSachLichChieuAction());
  }, [dispatch]);

  // Create a debounced function
  const debouncedSearch = useCallback(
    _.debounce((value) => {
      dispatch(layDanhSachLichChieuAction(value));
    }, 500),
    [dispatch]
  );

  useEffect(() => {
    return () => {
      if (debouncedSearch && debouncedSearch.cancel) {
        debouncedSearch.cancel();
      }
    };
  }, [debouncedSearch]);

  // Cleanup the debounce function on unmount
  const debouncedSearchRef = useRef();

  useEffect(() => {
    debouncedSearchRef.current = debounce((value) => {
      dispatch(layDanhSachLichChieuAction(value));
    }, 500);

    return () => {
      debouncedSearchRef.current.cancel();
    };
  }, [dispatch]);

  const handleSearch = (e) => {
    const value = e.target.value;
    debouncedSearchRef.current(value);
  };
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      sorter: (a, b) => a.id - b.id,
      defaultSortOrder: "descend",
      width: "5%",
      align: "center",
      render: (text) => (
        <Tag className="!rounded-lg" color="blue">
          {text}
        </Tag>
      ),
    },
    {
      title: "Tên Phim",
      dataIndex: "nameFilm",
      key: "nameFilm",
      sorter: (a, b) =>
        a.nameFilm.toLowerCase().trim() > b.nameFilm.toLowerCase().trim()
          ? 1
          : -1,
      sortDirections: ["descend"],
      width: "15%",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
    },
    {
      title: "Cụm Rạp",
      dataIndex: "groupName",
      width: "10%",
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
    {
      title: "Thuộc Rạp",
      dataIndex: "nameCinema",
      width: "15%",
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
    {
      title: "Thuộc Phòng",
      dataIndex: "roomName",
      width: "15%",
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
    {
      title: "Ngày Chiếu",
      dataIndex: "showDate",
      width: "10%",
      align: "center",
      render: (text) => (
        <span className="text-gray-600">
          {moment(text)
            .tz("Asia/Ho_Chi_Minh") // Chuyển sang múi giờ Việt Nam
            .format("DD/MM/YYYY HH:mm")}
        </span>
      ),
    },
    {
      title: "Số Vé",
      dataIndex: "numberTicket",
      width: "10%",
      align: "center",
      render: (text) => (
        <Tag className="!rounded-lg" color="green">
          {text}
        </Tag>
      ),
    },
    {
      title: "Ngày Tạo",
      dataIndex: "createdAt",
      width: "10%",
      align: "center",
      render: (text) => (
        <span className="text-gray-600">
          {moment(text)
            .tz("Asia/Ho_Chi_Minh") // Chuyển sang múi giờ Việt Nam
            .format("YYYY/MM/DD HH:mm")}{" "}
        </span>
      ),
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      width: "20%",
      align: "center",
      render: (text, showTime) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/ShowTimes/Edit/${showTime.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có muốn xóa Lịch Chiếu này?"
            onConfirm={() => dispatch(xoaLichChieuAction(showTime.id))}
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

  return (
    <div className="mt-5">
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ LỊCH CHIẾU
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/ShowTimes/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Lịch Chiếu
        </button>
        <Search
          placeholder="Nhập tên Phim để tìm lịch chiếu"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
          style={{ width: 400 }}
        />
      </div>
      <p className="text-red-500 mx-5">
        * Nhấn 2 lần vào tên phim để xem người đặt với lịch chiếu
      </p>
      <Table
        onRow={(record) => ({
          onDoubleClick: () =>
            history.push(`/Admin/ShowTimes/userWithShowTime/${record.id}`),
        })}
        columns={columns}
        dataSource={lstShowTime}
        rowKey="id"
        bordered
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
}
