import React, { useEffect, Fragment, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  layDanhSachComboAction,
  xoaComboAction,
  ChangeStatusComboAction,
} from "../../../redux/Actions/QuanLyBongNuocAction";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { Button, Input, Popconfirm, Table, Tag } from "antd";
import { history } from "../../../App";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import { formatPrice } from "../../../utils/formatPrice";
import { debounce } from "lodash";

export default function Combos(props) {
  const dispatch = useDispatch();
  const { lstCombos, loading } = useSelector(
    (state) => state.QuanLyBongNuocReducer
  );

  useEffect(() => {
    dispatch(layDanhSachComboAction());
  }, [dispatch]);

  const confirm = (id, status) => {
    if (status === "hidden") {
      dispatch(ChangeStatusComboAction(id, { isActive: false }));
    } else {
      dispatch(ChangeStatusComboAction(id, { isActive: true }));
    }
  };

  const columns = [
    {
      title: "STT",
      key: "stt",
      sorter: (a, b) => a.id - b.id,
      defaultSortOrder: "descend",
      render: (text, data, index) => (
        <Tag color="blue" className="font-semibold !rounded-lg">
          {index + 1}
        </Tag>
      ),
      align: "center",
    },
    {
      title: "Tên Combo",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortDirections: ["descend"],
      render: (text) => (
        <span className="text-blue-500 font-medium">{text}</span>
      ),
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      width: "20%",
      render: (text) => <span className="text-gray-600 truncate">{text}</span>,
    },
    {
      title: "Hình Ảnh",
      key: "image",
      render: (text, combo) => (
        <img
          style={{
            width: 80,
            height: 80,
            borderRadius: "8px",
            objectFit: "cover",
          }}
          src={`${DOMAIN_STATIC_FILE}${combo.imageUrl}`}
          alt={`${combo.name}`}
          onError={({ currentTarget }) => {
            currentTarget.onerror = null;
            currentTarget.src = `https://via.placeholder.com/80`;
          }}
        />
      ),
      align: "center",
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      sorter: (a, b) => a.price - b.price,
      render: (text) => (
        <Tag color="green" className="font-bold !rounded-lg">
          {formatPrice(text)}
        </Tag>
      ),
      align: "center",
    },
    {
      title: "Trạng Thái",
      dataIndex: "isActive",
      render: (text, combo) =>
        combo.isActive ? (
          <Popconfirm
            placement="top"
            title="Bạn có muốn ẩn combo này?"
            onConfirm={() => confirm(combo.id, "hidden")}
            okText="Yes"
            cancelText="No"
          >
            <Tag
              color="green"
              className="gap-1 cursor-pointer !flex !items-center !justify-center !rounded-lg"
            >
              <EyeOutlined /> Hiển Thị
            </Tag>
          </Popconfirm>
        ) : (
          <Popconfirm
            placement="top"
            title="Bạn có muốn hiển thị combo này?"
            onConfirm={() => confirm(combo.id, "display")}
            okText="Yes"
            cancelText="No"
          >
            <Tag
              color="red"
              className="gap-1 cursor-pointer !flex !items-center !justify-center !rounded-lg"
            >
              <EyeInvisibleOutlined /> Ẩn
            </Tag>
          </Popconfirm>
        ),
      align: "center",
    },
    {
      title: "Hành Động",
      dataIndex: "id",
      render: (text, combo) => (
        <div className="flex justify-around items-center">
          <NavLink
            to={`/Admin/Combos/Edit/${combo.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            <EditOutlined className="text-lg" />
          </NavLink>
          <div
            onClick={() => {
              if (window.confirm("Bạn có muốn xóa Combo?")) {
                dispatch(xoaComboAction(combo.id));
              }
            }}
            className="text-red-500 hover:text-red-700 cursor-pointer"
          >
            <DeleteOutlined className="text-lg" />
          </div>
        </div>
      ),
      align: "center",
    },
  ];

  const { Search } = Input;

  const debouncedSearch = useCallback(
    debounce((value) => {
      dispatch(layDanhSachComboAction(value));
    }, 500),
    [dispatch]
  );

  const handleSearch = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  return (
    <div>
      <h3 className="mt-10 text-2xl text-center font-bold text-gray-700">
        QUẢN LÝ COMBO BỎNG NƯỚC
      </h3>
      <div className="my-3 mx-10 flex justify-between items-center">
        <button
          onClick={() => {
            history.push("/Admin/Combo/Create");
          }}
          className="text-white bg-sky-500 flex items-center justify-center px-3 py-2 rounded-lg"
        >
          <PlusOutlined />
          Thêm Combo
        </button>
        <Search
          placeholder="Nhập tên Combo"
          enterButton
          allowClear
          size="large"
          onChange={handleSearch}
          style={{ width: 400 }}
        />
      </div>
      <Table
        columns={columns}
        dataSource={lstCombos}
        rowKey="id"
        bordered
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
