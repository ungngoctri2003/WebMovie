import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { history } from "../../../../App";
import { useDispatch } from "react-redux";
import { Menu, Dropdown, Drawer, Button } from "antd";
import { FcOnlineSupport } from "react-icons/fc";
import {
  DownOutlined,
  GiftOutlined,
  UserOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import _ from "lodash";
import { SIGN_OUT } from "../../../../redux/Types/QuanLyNguoiDungType";
import { GrUserAdmin } from "react-icons/gr";
import { FaUserCircle } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import styles from "./Header.module.css";

export default function Header() {
  const userLogin = JSON.parse(sessionStorage.getItem("USER_LOGIN"));
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "system"
  );
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768); // Detect if the device is mobile

  const element = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const menu = (
    <Menu>
      <Menu.Item key="0">
        <NavLink to={`/Profile`} className="flex justify-center items-center">
          <FaUserCircle style={{ marginRight: "3px" }} />
          Thông tin cá nhân
        </NavLink>
      </Menu.Item>
      <Menu.Item key="1">
        <NavLink
          className="flex justify-center items-center"
          onClick={() => {
            dispatch({ type: SIGN_OUT });
          }}
          to="/home"
        >
          <MdLogout style={{ marginRight: "3px" }} />
          Đăng xuất
        </NavLink>
      </Menu.Item>
    </Menu>
  );

  const handleLogin = () => {
    return (
      <div className={`${styles.rs_btn}`} id="rs_btn">
        {_.isEmpty(userLogin) ? (
          <div className="items-center flex-shrink-0 flex">
            <button
              onClick={() => history.push("/signIn")}
              className={`${styles.rs_header} flex items-center self-center px-6 py-3 font-semibold rounded text-black dark:text-white hover:text-blue-400 dark:hover:text-blue-400 hover:animate-pulse`}
            >
              <ion-icon name="log-in"></ion-icon>
              <span className="ml-1 uppercase text-lg">Đăng Nhập</span>
            </button>
            <button
              onClick={() => history.push("/signUp")}
              className={`${styles.rs_header} flex items-center self-center px-6 py-3 font-semibold rounded text-black dark:text-white hover:text-blue-400 dark:hover:text-blue-400 hover:animate-pulse`}
            >
              <ion-icon name="log-out"></ion-icon>
              <span className="ml-1 uppercase text-lg">Đăng ký</span>
            </button>
          </div>
        ) : (
          <div className="items-center justify-center flex-shrink-0 hidden lg:flex text-black dark:text-white">
            <Dropdown overlay={menu} trigger={["click"]}>
              <a
                className="flex justify-center items-center ant-dropdown-link text-black dark:text-white dark:hover:text-blue-400"
                onClick={(e) => e.preventDefault()}
              >
                <img
                  className="w-10 h-10 rounded-full"
                  src={userLogin.avatar}
                />
                <span className="mx-2 text-lg uppercase">
                  {userLogin.userName}
                </span>
                <DownOutlined size={20} />
              </a>
            </Dropdown>

            {userLogin?.typeUser.type !== "CLIENT" && (
              <div className="mb-0 ml-3 text-xl hover:text-blue-400 dark:hover:text-blue-400">
                <NavLink
                  id="loginAdmin"
                  className="flex justify-center items-center text-black dark:text-white dark:hover:text-blue-400 uppercase"
                  to="/Admin/Home"
                >
                  <GrUserAdmin size={30} />
                </NavLink>
              </div>
            )}
            <div className="mb-0 ml-3 text-xl hover:text-blue-400 dark:hover:text-blue-400">
              <NavLink
                className="flex justify-center items-center text-black dark:text-white dark:hover:text-blue-400 uppercase"
                to="/chat"
              >
                <FcOnlineSupport size={30} />
              </NavLink>
            </div>
          </div>
        )}
      </div>
    );
  };

  const options = [
    { icon: "sunny", text: "light" },
    { icon: "moon", text: "dark" },
    { icon: "desktop-outline", text: "system" },
  ];

  useEffect(() => {
    switch (theme) {
      case "dark":
        element.classList.add("dark");
        localStorage.setItem("theme", "dark");
        break;
      case "light":
        element.classList.remove("dark");
        localStorage.setItem("theme", "light");
        break;
      default:
        localStorage.removeItem("theme");
        break;
    }

    // Detect screen width on window resize
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [theme]);

  darkQuery.addEventListener("change", (e) => {
    if (!("theme" in localStorage)) {
      if (e.matches) {
        element.classList.add("dark");
      } else {
        element.classList.remove("dark");
      }
    }
  });

  const toggleDrawer = () => {
    setVisible(!visible);
  };

  return (
    <div className="relative">
      <nav className="border-gray-200 px-2 sm:px-4 py-2.5 rounded dark:text-gray-100 dark:bg-slate-900 duration-100 text-coolGray-800 fixed z-10 w-full bg-white">
        <div className="lg:container flex xl:flex-nowrap justify-between items-center mx-auto">
          <NavLink to="/home" className="flex items-center">
            <img src="beta.png" alt="Logo" />
          </NavLink>

          {/* Mobile Menu Button */}
          {isMobile && (
            <Button
              className="lg:hidden"
              icon={<MenuOutlined />}
              onClick={toggleDrawer}
            />
          )}

          <Drawer
            title="Menu"
            placement="right"
            onClose={toggleDrawer}
            visible={visible}
          >
            <Menu mode="vertical" defaultSelectedKeys={["1"]}>
              <Menu.Item key="1">
                <NavLink to="/home">Trang Chủ</NavLink>
              </Menu.Item>
              <Menu.Item key="2">
                <NavLink to="/GroupCinema">Cụm Rạp</NavLink>
              </Menu.Item>
              <Menu.Item key="3">
                <NavLink to="/PostClient">Tin Mới</NavLink>
              </Menu.Item>
            </Menu>
          </Drawer>

          {/* Desktop Menu */}
          {!isMobile && (
            <div className="md:block md:w-auto lg:flex" id="desktop_menu">
              <ul className="flex justify-center items-center h-full mb-0 mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium mx-5">
                <li className="items-center flex-shrink-0 flex">
                  <NavLink
                    to="/home"
                    className={`${styles.rs_header} flex items-center self-center px-6 py-3 font-semibold rounded text-black dark:text-white hover:text-blue-400 dark:hover:text-blue-400 hover:animate-pulse`}
                  >
                    <ion-icon name="home-outline"></ion-icon>
                    <span className="ml-1 uppercase text-lg">Trang Chủ</span>
                  </NavLink>
                </li>
                <li className="items-center flex-shrink-0 flex">
                  <NavLink
                    to="/GroupCinema"
                    className={`${styles.rs_header} flex items-center self-center px-6 py-3 font-semibold rounded text-black dark:text-white hover:text-blue-400 dark:hover:text-blue-400 hover:animate-pulse`}
                  >
                    <ion-icon name="film-outline"></ion-icon>
                    <span className="ml-1 uppercase text-lg">Cụm Rạp</span>
                  </NavLink>
                </li>
                <li className="items-center flex-shrink-0 flex">
                  <NavLink
                    to="/PostClient"
                    className={`${styles.rs_header}  flex items-center self-center px-6 py-3 font-semibold rounded text-black dark:text-white hover:text-blue-400 dark:hover:text-blue-400 hover:animate-pulse`}
                  >
                    <GiftOutlined />
                    <span className="ml-1 uppercase text-lg">TIN MỚI</span>
                  </NavLink>
                </li>
              </ul>
            </div>
          )}

          {/* Handle Login */}
          {handleLogin()}

          {/* Theme Switch */}
          {userLogin && (
            <div className="top-5 right-10 duration-100 dark:bg-slate-800 bg-gray-100 rounded hidden md:block">
              {options.map((opt) => (
                <button
                  key={opt.text}
                  onClick={() => setTheme(opt.text)}
                  className={`w-8 h-8 leading-9 text-xl rounded-full m-1 ${
                    theme === opt.text && "text-sky-600"
                  }`}
                >
                  <ion-icon name={opt.icon}></ion-icon>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
