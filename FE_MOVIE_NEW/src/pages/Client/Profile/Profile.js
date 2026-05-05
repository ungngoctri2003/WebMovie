import React, { useEffect, useState, memo, useCallback } from "react";
import { message, Table, Tabs, Tag } from "antd";
import { Card, Button, Empty, notification } from "antd";
import { List, Typography, Row, Col, Divider } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import _ from "lodash";
import moment from "moment";
import QRCode from "react-qr-code";
import LazyLoad from "react-lazyload";

import {
  SendVerifyEmailAction,
  capNhatNguoiDungAction,
  layChiTietNguoiDungAction,
} from "../../../redux/Actions/QuanLyNguoiDungAction";
import { danhSachVeTheoUserAction } from "../../../redux/Actions/QuanLyTicketAction";
import { danhSachComboTheoUser } from "../../../redux/Actions/QuanLyComBoAction";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import { Redirect } from "react-router-dom";
import { checkoutServices } from "../../../services/CheckoutServices";
import {
  formatDiem,
  formatDiem1,
  formatPrice,
} from "../../../utils/formatPrice";
import "./style.css";
export default function Profile(props) {
  const { userLogin } = useSelector((state) => state.QuanLyNguoiDungReducer);
  if (JSON.stringify(userLogin) === "{}") {
    alert("Bạn cần đăng nhập");
    return <Redirect to="/home" />;
  }
  const { TabPane } = Tabs;
  return (
    <div className="py-20 container ">
      <Tabs className="dark:text-white" defaultActiveKey="1" centered>
        <TabPane tab="Thông tin cá nhân" key="1">
          <DetailsProfile {...props} />
        </TabPane>
        <TabPane tab="Lịch sử đặt vé" key="2">
          <BookingHistory {...props} />
        </TabPane>
        <TabPane tab="Combo đã mua" key="3">
          <ComBoHistory {...props} />
        </TabPane>
        <TabPane tab="Phim yêu thích" key="4">
          <FavoriteFilm {...props} />
        </TabPane>
      </Tabs>
    </div>
  );
}

export const DetailsProfile = memo(function DetailsProfile(props) {
  const { userEdit, userLogin } = useSelector(
    (state) => state.QuanLyNguoiDungReducer
  );
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(layChiTietNguoiDungAction(userLogin?.id));
  }, []);
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      typeUser: userEdit?.type_user?.id,
      email: userEdit.email,
      userName: userEdit.userName,
      password: "",
      phoneNumber: userEdit.phoneNumber,
      points: userEdit?.points,
    },
    onSubmit: (values) => {
      dispatch(capNhatNguoiDungAction(userEdit.id, values));
    },
    validationSchema: Yup.object({
      userName: Yup.string().required("Tài khoản Không được trống"),
      email: Yup.string()
        .email("Email chưa đúng định dạng")
        .required("Email không được trống"),
      password: Yup.string()
        .required("Mật khẩu Không được trống")
        .min(6, "Bạn cần nhập ít nhất 6 kí tự")
        .max(9, "Bạn cần nhập ít hơn 10 kí tự"),
      phoneNumber: Yup.string().required("Số ĐT Không được trống"),
      points: Yup.number().required("Không được trống !"),
    }),
  });

  return (
    <div className="flex items-center justify-center">
      <form onSubmit={formik.handleSubmit} className="w-full max-w-xl">
        <div>
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full  px-3 mb-6 md:mb-0">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Email
              </label>
              <input
                name="email"
                disabled
                value={formik.values.email}
                onChange={formik.handleChange}
                className="appearance-none block w-full bg-gray-200 text-gray-700  rounded py-3 px-4 mb-3 leading-tight border border-gray-200 focus:outline-none focus:bg-white focus:border-gray-500"
                type="email"
                placeholder=" ...@gmail.com"
              />
              {formik.errors.email && formik.touched.email && (
                <p className="text-red-700 mb-0">{formik.errors.email}</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full  px-3 mb-6 md:mb-0">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Tài khoản
              </label>
              <input
                name="userName"
                value={formik.values.userName}
                onChange={formik.handleChange}
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                type="text"
                placeholder="Tài Khoản"
              />
              {formik.errors.userName && formik.touched.userName && (
                <p className="text-red-700 mb-0">{formik.errors.userName}</p>
              )}
            </div>
          </div>
          {/* User Points */}
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full px-3 mb-6 md:mb-0">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Điểm tích lũy
              </label>
              <input
                name="points"
                value={formatDiem1(formik.values.points)}
                disabled
                className="appearance-none block w-full bg-gray-200 text-gray-700  rounded py-3 px-4 mb-3 leading-tight border border-gray-200 focus:outline-none focus:bg-white focus:border-gray-500"
                type="text"
                placeholder="0"
              />
            </div>
          </div>
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full  px-3 mb-6 md:mb-0">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Mật khẩu
              </label>
              <input
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                type="password"
              />
              {formik.errors.password && formik.touched.password && (
                <p className="text-red-700 mb-0">{formik.errors.password}</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full  px-3 mb-6 md:mb-0">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Số điện thoại
              </label>
              <input
                name="phoneNumber"
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
                className="appearance-none block w-full bg-gray-200 text-gray-700  rounded py-3 px-4 mb-3 leading-tight border border-gray-200 focus:outline-none focus:bg-white focus:border-gray-500"
                type="text"
                placeholder="0962...."
              />
              {formik.errors.phoneNumber && formik.touched.phoneNumber && (
                <p className="text-red-700 mb-0">{formik.errors.phoneNumber}</p>
              )}
            </div>
          </div>
          {!userEdit.isVerify ? (
            <div className="flex flex-wrap -mx-3 mb-6 cursor-pointer hover:text-red-700">
              <div className="w-full  px-3 mb-6 md:mb-0">
                <p
                  className="dark:text-white dark:hover:text-red-700"
                  onClick={() => {
                    dispatch(
                      SendVerifyEmailAction(userEdit.email, userEdit.id)
                    );
                  }}
                >
                  Nhấn để xác thực tài khoản
                </p>
              </div>
            </div>
          ) : null}
        </div>
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-4 py-3 text-white text-base border   bg-blue-400 rounded"
          >
            Cập nhật
          </button>
        </div>
      </form>
    </div>
  );
});

//const { Text, Title } = Typography;

export const BookingHistory = memo(function BookingHistory(props) {
  const { userLogin } = useSelector((state) => state.QuanLyNguoiDungReducer);
  const { lstTicketWithUser } = useSelector(
    (state) => state.QuanLyTicketReducer
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (userLogin?.id) {
      dispatch(danhSachVeTheoUserAction(userLogin.id));
    }
  }, [dispatch, userLogin]);

  const columns = [
    {
      title: "Phim",
      dataIndex: "nameFilm",
      key: "nameFilm",
      render: (text, record) => (
        <Row align="middle">
          <Col span={6}>
            <LazyLoad height={50} offset={100}>
              <img
                src={`${DOMAIN_STATIC_FILE}${record.imgFilm}`}
                alt={record.nameFilm}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />
            </LazyLoad>
          </Col>
          <Col span={18} style={{ paddingLeft: "10px" }}>
            <Title level={5} className="text-gray-800 dark:text-gray-200">
              {text}
            </Title>
          </Col>
        </Row>
      ),
    },
    {
      title: "Rạp / Phòng",
      dataIndex: "cinemaDetails",
      key: "cinemaDetails",
      render: (text, record) => (
        <div>
          <p className="text-gray-600 dark:text-gray-400">{record.groupName}</p>
          <p className="text-gray-600 dark:text-gray-400">
            {record.cinemaName}
          </p>
          <p className="text-gray-600 dark:text-gray-400">{` ${record.roomName}`}</p>
        </div>
      ),
    },
    {
      title: "Ngày đặt",
      dataIndex: "bookingDate",
      key: "bookingDate",
      render: (text) => moment(text).format("DD-MM-YYYY HH:mm A"),
    },
    {
      title: "Ngày chiếu",
      dataIndex: "showDate",
      key: "showDate",
      render: (text) => moment(text).format("DD-MM-YYYY HH:mm A"),
    },
    {
      title: "Ghế số",
      dataIndex: "seats",
      key: "seats",
      render: (seats) => (
        <div>
          {seats.map((seat, index) => (
            <Tag color="red" key={index} style={{ margin: "5px" }}>
              {seat.seatName}
            </Tag>
          ))}
        </div>
      ),
    },
    {
      title: "QR Code",
      dataIndex: "qrCode",
      key: "qrCode",
      render: (text, record) => {
        const qr_generate = {
          IDShowtime: record.IDShowtime,
          Film: record.nameFilm,
          Room: record.roomName,
          ShowDate: record.showDate,
        };
        return (
          <QRCode
            size={100}
            value={JSON.stringify(qr_generate)}
            style={{ maxWidth: "100%", height: "auto" }}
          />
        );
      },
    },
  ];

  const data = useMemo(() => {
    return [...lstTicketWithUser]
      .map((ticket) => ({
        key: ticket.IDShowtime,
        nameFilm: ticket.nameFilm,
        imgFilm: ticket.imgFilm,
        groupName: ticket.groupName,
        cinemaName: ticket.cinemaName,
        roomName: ticket.roomName,
        bookingDate: _.head(ticket.lstTicket).createdAt, // Ngày đặt vé
        showDate: ticket.showDate,
        seats: ticket.lstTicket,
      }))
      .sort((a, b) => moment(b.bookingDate) - moment(a.bookingDate)); // Sắp xếp giảm dần theo ngày đặt vé
  }, [lstTicketWithUser]);
  return (
    <div className="flex justify-center p-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-4xl">
        <Title level={3} className="text-gray-800 dark:text-gray-200">
          Lịch sử Đặt Vé
        </Title>
        <Table
          columns={columns}
          dataSource={data}
          pagination={{ pageSize: 5 }}
          rowKey="key"
          bordered
          rowClassName="dark:text-white text-black dark:bg-gray-800"
        />
      </div>
    </div>
  );
});

const { Title, Text } = Typography;

export const ComBoHistory = memo(function ComBoHistory() {
  const { userLogin } = useSelector((state) => state.QuanLyNguoiDungReducer);
  const { lstComboWithUser } = useSelector((state) => state.QuanLyComboReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (userLogin?.id) {
      dispatch(danhSachComboTheoUser(userLogin.id));
    }
  }, [dispatch, userLogin]);

  const columns = [
    {
      title: "Combo",
      dataIndex: "comboName",
      key: "comboName",
      render: (text, record) => (
        <Row>
          <Col span={4}>
            <LazyLoad height={50} offset={100}>
              <img
                src={`${DOMAIN_STATIC_FILE}${record.comboImage}`}
                alt={record.comboName}
                style={{ width: "50px", height: "50px", borderRadius: "8px" }}
              />
            </LazyLoad>
          </Col>
          <Col span={20} style={{ paddingLeft: "10px" }}>
            <Title level={4}>{text}</Title>
            <Text>{`Phim: ${record.nameFilm}`}</Text>
          </Col>
        </Row>
      ),
    },
    {
      title: "Số lượng",
      dataIndex: "quantity",
      key: "quantity",
      render: (quantity) => `${quantity}x`,
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (price) => formatPrice(price),
    },
    {
      title: "Tổng giá",
      dataIndex: "totalPrice",
      key: "totalPrice",
      render: (totalPrice) => formatPrice(totalPrice),
    },
    {
      title: "Ngày mua",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt) => moment(createdAt).format("DD-MM-YYYY"),
    },
    {
      title: "Thời gian",
      dataIndex: "createdAt",
      key: "createdAtTime",
      render: (createdAt) => moment(createdAt).format("HH:mm A"),
    },
  ];

  const data = [...lstComboWithUser]
    .sort((a, b) => moment(b.createdAt) - moment(a.createdAt))
    .map((combo) => ({
      key: combo.id,
      comboName: combo.comboName,
      comboImage: combo.comboImage,
      nameFilm: combo.nameFilm,
      quantity: combo.quantity,
      price: combo.price,
      totalPrice: combo.price * combo.quantity,
      createdAt: combo.createdAt,
    }));

  return (
    <div style={{ padding: "20px" }}>
      <Table
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 5 }}
        rowKey="key"
        bordered
        rowClassName="dark:text-white text-black dark:bg-gray-800"
      />
    </div>
  );
});
export const FavoriteFilm = memo(function FavoriteFilm(props) {
  const [favoriteFilms, setFavoriteFilms] = useState([]);

  useEffect(() => {
    // Get favorite films from localStorage
    const savedFilms = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavoriteFilms(savedFilms);
  }, []);

  const handleDeleteFilm = useCallback(
    (index) => {
      const updatedFilms = [...favoriteFilms];
      updatedFilms.splice(index, 1);
      setFavoriteFilms(updatedFilms);
      localStorage.setItem("favorites", JSON.stringify(updatedFilms));
      message.error("Bộ phim đã chọn đã bị xóa khỏi mục yêu thích của bạn.");
    },
    [favoriteFilms]
  );

  const renderFavoriteFilms = () => {
    if (favoriteFilms.length === 0) {
      return <Empty description="No favorite films found." />;
    }

    return favoriteFilms.map((film, index) => {
      // Giới hạn độ dài mô tả phim
      const shortDescription =
        film.description.length > 100
          ? `${film.description.substring(0, 100)}...`
          : film.description;

      return (
        <Card
          key={index}
          hoverable
          cover={
            <img
              alt={film.name}
              src={`${DOMAIN_STATIC_FILE}${film.imgFilm}`}
              className="rounded-lg max-h-72 object-cover shadow-lg"
            />
          }
          actions={[
            <Button
              type="primary"
              danger
              shape="round"
              onClick={() => handleDeleteFilm(index)}
              className=" bg-red-500 dark:text-white  hover:bg-red-600 focus:ring-2 focus:ring-red-500 "
            >
              Delete
            </Button>,
          ]}
          className=" mb-6 w-72 m-2 p-6 rounded-lg shadow-xl transform transition-transform hover:scale-105 dark:bg-gray-800 dark:text-white"
          style={{ backgroundColor: "transparent" }}
        >
          <Card.Meta
            title={
              <span className="text-xl font-semibold dark:text-white">
                {film.nameFilm}
              </span>
            }
            description={
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {shortDescription}
              </p>
            }
          />
        </Card>
      );
    });
  };

  return (
    <div className="py-10  dark:bg-gray-900 transition-colors">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white uppercase">
        Favorite Films
      </h2>
      <div className="flex flex-wrap justify-center gap-5">
        {renderFavoriteFilms()}
      </div>
    </div>
  );
});
