import React, { useEffect, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  layDanhSachBaiVietAction,
  xoaBaiVietAction,
} from "../../../redux/Actions/QuanLyBaiVietAction";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { Table, Button, Tag, Popconfirm } from "antd";
import { history } from "../../../App";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";

export default function Posts(props) {
  const dispatch = useDispatch();
  const { lstPosts } = useSelector((state) => state.QuanLyBaiVietReducer);

  useEffect(() => {
    dispatch(layDanhSachBaiVietAction());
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
        <Tag style={{ borderRadius: 8 }} color="blue">
          {text}
        </Tag>
      ),
    },
    {
      title: "Tiêu Đề",
      dataIndex: "title",
      key: "title",
      sorter: (a, b) =>
        a.title.toLowerCase().trim() > b.title.toLowerCase().trim() ? 1 : -1,
      sortDirections: ["descend"],
      width: "25%",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
    },
    {
      title: "Nội Dung",
      dataIndex: "content",
      render: (text) => (
        <div
          style={{
            maxWidth: 300,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </div>
      ),
      width: "35%",
    },
    {
      title: "Hình Ảnh",
      dataIndex: "image_url",
      render: (text, post) => (
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid #ddd",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundImage: `url(${DOMAIN_STATIC_FILE}${post.image_url})`,
          }}
        >
          <img
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            src={`${DOMAIN_STATIC_FILE}${post.image_url}`}
            alt={post.image_url}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null; // prevents looping
              currentTarget.src = `https://picsum.photos/id/200/300`;
            }}
          />
        </div>
      ),
      width: "15%",
      align: "center",
    },
    {
      title: "Người đăng",
      dataIndex: "userName",
      width: "10%",
      align: "center",
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      width: "20%",
      align: "center",
      render: (text, post) => (
        <div className="flex justify-around items-center">
          <NavLink
            className="text-blue-500 hover:text-blue-700"
            to={`/Admin/Posts/Edit/${post.id}`}
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có muốn xóa bài viết này?"
            onConfirm={() => dispatch(xoaBaiVietAction(post.id))}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="!text-red-500 !hover:text-red-700 cursor-pointer text-lg" />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <Fragment>
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ BÀI VIẾT
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/Posts/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Bài Viết
        </button>
      </div>
      <div className="mx-10">
        <Table
          columns={columns}
          dataSource={lstPosts}
          rowKey="id"
          bordered
          pagination={{ pageSize: 5 }}
        />
      </div>
    </Fragment>
  );
}
