import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Popconfirm, Tag } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { history } from "../../../App";
import {
  ChangeStatusBannerAction,
  DeleteBannerAction,
  GetBannerAction,
} from "../../../redux/Actions/BannerAction";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";

export default function Banner(props) {
  const { lstBanner } = useSelector((state) => state.BannerReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(GetBannerAction());
  }, [dispatch]);

  const confirm = (id, status) => {
    if (status === "hidden") {
      dispatch(ChangeStatusBannerAction(id, { isActive: false }));
    } else {
      dispatch(ChangeStatusBannerAction(id, { isActive: true }));
    }
  };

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
      title: "Banner",
      dataIndex: "image",
      render: (text, banner) => (
        <div
          style={{
            display: "flex", // Sử dụng Flexbox
            justifyContent: "center", // Căn giữa theo chiều ngang
            alignItems: "center", // Căn giữa theo chiều dọc
            width: "100%",
            height: "100%",
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid #ddd",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundImage: `url(${DOMAIN_STATIC_FILE}${banner.image})`,
            }}
          >
            <img
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0,
              }}
              src={`${DOMAIN_STATIC_FILE}${banner.image}`}
              alt={banner.image}
              onError={({ currentTarget }) => {
                currentTarget.onerror = null;
                currentTarget.src = `https://picsum.photos/id/237/200/300`;
              }}
            />
          </div>
        </div>
      ),
      width: "15%",
      align: "center",
    },
    {
      title: "Trạng Thái",
      dataIndex: "isActive",
      render: (text, banner) =>
        banner.isActive ? (
          <Popconfirm
            placement="top"
            title="Bạn có muốn ẩn banner này?"
            onConfirm={() => confirm(banner.id, "hidden")}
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
            title="Bạn có muốn hiển thị banner này?"
            onConfirm={() => confirm(banner.id, "display")}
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
      title: "Hành Động",
      dataIndex: "id",
      width: "10%",
      align: "center",
      render: (text, banner) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/Banners/Edit/${banner.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <Popconfirm
            title="Bạn có muốn xóa banner này?"
            onConfirm={() => dispatch(DeleteBannerAction(banner.id))}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="!text-red-500 hover:text-red-700 cursor-pointer text-lg" />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <Fragment>
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        QUẢN LÝ TÀI BANNER
      </h2>
      <div className="mx-10 mb-5 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/Banners/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Banner
        </button>
      </div>
      <div className="mx-10">
        <Table
          columns={columns}
          dataSource={lstBanner}
          rowKey="id"
          bordered
          pagination={{ pageSize: 5 }}
        />
      </div>
    </Fragment>
  );
}
