import React, { Fragment, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Input, Tag, Button, Popconfirm } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CalendarOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { history } from "../../../App";
import {
  ChangeStatusFilmAction,
  layDanhSachPhimAction,
  xoaPhimAction,
} from "../../../redux/Actions/QuanLyPhimAction";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import moment from "moment";
import { debounce } from "lodash";

export default function Film(props) {
  const { lstPhim } = useSelector((state) => state.QuanLyPhimReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(layDanhSachPhimAction());
  }, [dispatch]);
  const confirm = (id, status) => {
    if (status === "hidden") {
      dispatch(ChangeStatusFilmAction(id, { isActive: false }));
    } else {
      dispatch(ChangeStatusFilmAction(id, { isActive: true }));
    }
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
      width: "20%",
      render: (text) => (
        <span className="font-medium text-gray-700 break-words">{text}</span>
      ),
    },
    {
      title: "Thể loại",
      dataIndex: "genre",
      key: "genre",
      width: "10%",
      render: (text) => {
        if (!text) {
          return (
            <Tag className="!rounded-lg" color="red">
              Không có thể loại
            </Tag>
          );
        }
        const genres = text.split(",");
        return genres.map((genre, index) => (
          <Tag className="!rounded-lg" color="blue" key={index}>
            {genre.trim()}
          </Tag>
        ));
      },
    },
    {
      title: "Ngày công chiếu",
      dataIndex: "showtime",
      width: "10%",
      align: "center",
      render: (text) => (
        <span className="text-gray-600">
          {moment(text).format("DD/MM/YYYY hh:mm A")}
        </span>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "comingSoon",
      width: "10%",
      align: "center",
      render: (text, film) => (
        <Tag
          className="!rounded-lg"
          color={film.nowShowing ? "green" : "orange"}
        >
          {film.nowShowing ? "Đang chiếu" : "Sắp Chiếu"}
        </Tag>
      ),
    },
    {
      title: "Trạng Thái Hiển Thị",
      dataIndex: "isActive",
      render: (text, film) =>
        film.isActive ? (
          <Popconfirm
            placement="top"
            title="Bạn có muốn ẩn film này?"
            onConfirm={() => confirm(film.id, "hidden")}
            okText="Yes"
            cancelText="No"
          >
            <Tag
              color="green"
              className="cursor-pointer !flex !items-center !justify-center !rounded-lg gap-1"
            >
              <EyeOutlined /> Hiển Thị
            </Tag>
          </Popconfirm>
        ) : (
          <Popconfirm
            placement="top"
            title="Bạn có muốn hiển thị film này?"
            onConfirm={() => confirm(film.id, "display")}
            okText="Yes"
            cancelText="No"
          >
            <Tag
              color="red"
              className="cursor-pointer !flex !items-center !justify-center !rounded-lg gap-1"
            >
              <EyeInvisibleOutlined /> Ẩn
            </Tag>
          </Popconfirm>
        ),
      width: "10%",
      align: "center",
    },
    {
      title: "Ảnh",
      dataIndex: "imgFilm",
      width: "15%",
      align: "center",
      render: (text, film) => (
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid #ddd",
          }}
        >
          <img
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            src={`${DOMAIN_STATIC_FILE}${film.imgFilm}`}
            alt={film.imgFilm}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null;
              currentTarget.src = `https://picsum.photos/id/200/300`;
            }}
          />
        </div>
      ),
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      width: "20%",
      render: (text) => (
        <span className="text-gray-600 break-words">{text}</span>
      ),
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      width: "20%",
      align: "center",
      render: (_, film) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/Films/Edit/${film.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có muốn xóa phim này?"
            onConfirm={() => dispatch(xoaPhimAction(film.id))}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="!text-red-500 !hover:text-red-700 cursor-pointer text-lg" />
          </Popconfirm>
        </div>
      ),
    },
  ];

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(layDanhSachPhimAction(value));
    }, 500),
    [dispatch]
  );

  const handleSearch = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  const { Search } = Input;

  return (
    <Fragment>
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ PHIM
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/Films/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Phim
        </button>
        <Search
          placeholder="Nhập tên phim"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
          style={{ width: 400 }}
        />
      </div>
      <Table
        columns={columns}
        dataSource={lstPhim}
        rowKey="id"
        bordered
        pagination={{ pageSize: 5 }}
      />
    </Fragment>
  );
}
