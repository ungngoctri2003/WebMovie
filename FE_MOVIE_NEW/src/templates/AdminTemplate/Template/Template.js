import React, { Fragment, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Route } from "react-router";
import { NavLink, Redirect, useLocation } from "react-router-dom";
import { Layout, Menu, Dropdown } from "antd";
import Cookies from "js-cookie";
import {
  DesktopOutlined,
  UserOutlined,
  DownOutlined,
  CalendarOutlined,
  VideoCameraOutlined,
  WomanOutlined,
  ShopOutlined,
  ClusterOutlined,
  HomeOutlined,
  BellOutlined,
  LogoutOutlined,
  CoffeeOutlined,
} from "@ant-design/icons";
import { SIGN_OUT } from "../../../redux/Types/QuanLyNguoiDungType";
import { history } from "./../../../App";
import { SlLogout } from "react-icons/sl";
import { FaUserCircle } from "react-icons/fa";
import { MdLogout, MdOutlineLocalPostOffice } from "react-icons/md";
import { PiFlagBannerBold } from "react-icons/pi";
import { BsPostcardHeart } from "react-icons/bs";
const { Sider, Header } = Layout;

export default function Template(props) {
  const location = useLocation(); // Lấy đường dẫn hiện tại từ URL
  const [collapsed, setCollapsed] = useState(false);
  const userLogin = JSON.parse(sessionStorage.getItem("USER_LOGIN"));
  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo(0, 0);
  });

  const onCollapse = (collapsed) => {
    setCollapsed(collapsed);
  };

  if (!userLogin || JSON.stringify(userLogin) === "{}") {
    alert("Bạn cần đăng nhập để thực hiện chức năng");
    return <Redirect to="/signIn" />;
  }
  if (userLogin.typeUser.type === "CLIENT") {
    alert("Bạn Không có quyền để truy cập trang Web này ");
    return <Redirect to="/" />;
  }

  const menu = (
    <Menu>
      <Menu.Item key="0">
        <NavLink to={`/Profile`} className="flex justify-center items-center ">
          <FaUserCircle style={{ marginRight: "3px" }} />
          Cập nhật thông tin
        </NavLink>
      </Menu.Item>
      <Menu.Item key="1">
        <NavLink
          className="flex justify-center items-center "
          onClick={() => {
            Cookies.remove("cookieUser");
            dispatch({
              type: SIGN_OUT,
            });
          }}
          to="/signIn"
        >
          <MdLogout style={{ marginRight: "3px" }} />
          Đăng xuất
        </NavLink>
      </Menu.Item>
    </Menu>
  );

  const { Component, ...resRoute } = props;

  return (
    <Route
      {...resRoute}
      render={(propsRoute) => {
        return (
          <Fragment>
            <Layout style={{ minHeight: "200vh" }}>
              <Sider collapsible collapsed={collapsed} onCollapse={onCollapse}>
                <div className="logo" />
                <Menu
                  theme="dark"
                  selectedKeys={[location.pathname]} // Đồng bộ với URL
                  mode="inline"
                >
                  <Menu.Item key="/Admin/Home" icon={<HomeOutlined />}>
                    <NavLink to="/Admin/Home">Dashboard</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/VeComBo" icon={<ShopOutlined />}>
                    <NavLink to="/Admin/VeComBo">Vé & Combo</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Users" icon={<UserOutlined />}>
                    <NavLink id="userOutlined" to="/Admin/Users">
                      Tài Khoản
                    </NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Combo" icon={<CoffeeOutlined />}>
                    <NavLink to="/Admin/Combo">Combo</NavLink>
                  </Menu.Item>
                  <Menu.Item
                    key="/Admin/GroupCinemas"
                    icon={<ClusterOutlined />}
                  >
                    <NavLink to="/Admin/GroupCinemas">Cụm Rạp</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Cinemas" icon={<ShopOutlined />}>
                    <NavLink to="/Admin/Cinemas">Rạp Chiếu</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Rooms" icon={<DesktopOutlined />}>
                    <NavLink to="/Admin/Rooms">Phòng</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Films" icon={<VideoCameraOutlined />}>
                    <NavLink to="/Admin/Films">Phim</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/ShowTimes" icon={<CalendarOutlined />}>
                    <NavLink to="/Admin/ShowTimes">Lịch Chiếu</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/TypeUsers" icon={<WomanOutlined />}>
                    <NavLink to="/Admin/TypeUsers">Loại Người Dùng</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Banners" icon={<PiFlagBannerBold />}>
                    <NavLink to="/Admin/Banners">Banner</NavLink>
                  </Menu.Item>
                  <Menu.Item
                    key="/Admin/Feedback"
                    icon={<MdOutlineLocalPostOffice />}
                  >
                    <NavLink to="/Admin/Feedback">Feedback</NavLink>
                  </Menu.Item>
                  <Menu.Item key="/Admin/Posts" icon={<BsPostcardHeart />}>
                    <NavLink to="/Admin/Posts">Bài Viết</NavLink>
                  </Menu.Item>
                </Menu>
              </Sider>

              <Layout className="site-layout">
                <Header
                  className="site-layout-background "
                  style={{ padding: 0, height: "50px" }}
                >
                  <div className="flex justify-end items-center h-full px-10 cursor-pointer">
                    <Dropdown overlay={menu} trigger={["click"]}>
                      <span
                        className="ant-dropdown-link text-lg text-white uppercase flex items-center"
                        onClick={(e) => e.preventDefault()}
                      >
                        <img
                          className="w-10 h-10 rounded-full pr-2"
                          src={userLogin.avatar}
                        />
                        {userLogin.userName}
                        <DownOutlined className="ml-1" />
                      </span>
                    </Dropdown>
                    <div className="ml-3 flex items-center">
                      <NavLink
                        id="logAdmin"
                        className="uppercase"
                        to="/"
                        style={(isActive) => ({
                          color: isActive ? "white" : "white",
                        })}
                      >
                        <SlLogout size={20} />
                      </NavLink>
                    </div>
                  </div>
                </Header>

                <Component {...propsRoute} />
              </Layout>
            </Layout>
          </Fragment>
        );
      }}
    />
  );
}
