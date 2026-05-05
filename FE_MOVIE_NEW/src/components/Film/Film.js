import React, { useState, useEffect } from "react";
import {
  PlayCircleOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";
import _ from "lodash";
import "./Film.css";
import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { DOMAIN_STATIC_FILE } from "../../utils/Settings/config";
import { OPEN_MODAL_TRAILER } from "../../redux/Types/ModalType";
import { history } from "../../App";
import { Skeleton, message } from "antd";

export default function Film(props) {
  const { phim } = props;
  const dispatch = useDispatch();

  // State to track if the movie is a favorite
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true); // State for skeleton loading

  useEffect(() => {
    // Simulate loading effect
    const timer = setTimeout(() => setLoading(false), 1000);

    // Check localStorage for saved favorite films
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorite(favorites.some((film) => film.id === phim.id));

    return () => clearTimeout(timer); // Cleanup timer
  }, [phim.id]);

  const handleFavoriteClick = () => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      // Remove from favorites
      favorites = favorites.filter((film) => film.id !== phim.id);
      message.error("Bộ phim đã chọn đã bị xóa khỏi mục yêu thích của bạn.");
    } else {
      // Add to favorites
      favorites.push(phim);
      message.success(
        "Bộ phim đã chọn đã được thêm vào mục yêu thích của bạn."
      );
    }

    // Save updated favorites to localStorage
    localStorage.setItem("favorites", JSON.stringify(favorites));
    setIsFavorite(!isFavorite); // Update state
  };

  if (loading) {
    // Render skeleton while loading
    return (
      <div className="parent" style={{ height: "450px" }}>
        <Skeleton.Image style={{ width: 300, height: 250 }} />
        <Skeleton active paragraph={{ rows: 3 }} />
      </div>
    );
  }

  return (
    <div className="parent" style={{ height: "450px" }}>
      <div className="flex flex-col h-full m-3 p-5 rounded-xl bg-white dark:bg-slate-800 ring-1 ring-slate-900/5 shadow-2xl shadow-blue-500/50 dark:shadow-pink-800 hover:-translate-y-4 hover:ease-in-out hover:duration-700">
        <div
          style={{
            backgroundImage: `url(${DOMAIN_STATIC_FILE}${phim.imgFilm})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            position: "relative",
          }}
        >
          <img
            src={`${DOMAIN_STATIC_FILE}${phim.imgFilm}`}
            className="opacity-0 w-full object-cover"
            style={{ height: 250 }}
            alt={`${DOMAIN_STATIC_FILE}${phim.imgFilm}`}
          />
          <div
            className="w-full playVideo"
            style={{
              top: 0,
              height: 250,
              position: "absolute",
              backgroundColor: "rgba(0,0,0,.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => {
              dispatch({
                type: OPEN_MODAL_TRAILER,
                data: {
                  trailer: phim.trailer,
                  tenPhim: phim.nameFilm,
                },
              });
            }}
          >
            <div className="rounded-full cursor-pointer">
              <button>
                <PlayCircleOutlined
                  style={{ fontSize: "50px", color: "#fff", opacity: 0.7 }}
                />
              </button>
            </div>
          </div>
        </div>
        <div
          onClick={() => {
            history.push(`/DetailsFilm/${phim.id}`);
          }}
          className="cursor-pointer"
        >
          <div className="mt-6 mb-2">
            <h2 className="text-xl h-16 font-semibold tracking-wide dark:text-white">
              {phim.nameFilm}
            </h2>
          </div>
          <p className="moTa pt-3 text-coolGray-800 dark:text-white">
            {_.truncate(phim.description, { length: 80, separator: "" })}
          </p>
        </div>

        {/* Favorite button */}
        <div
          className="absolute top-4 right-4"
          style={{ cursor: "pointer" }}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? (
            <HeartFilled style={{ fontSize: "30px", color: "red" }} />
          ) : (
            <HeartOutlined style={{ fontSize: "30px", color: "white" }} />
          )}
        </div>
      </div>

      {/* Book Ticket Button */}
      <div className="child flex justify-center">
        <button className="px-10 py-2 text-xl rounded-xl bg-red-500 text-white animate-bounce">
          <NavLink
            className="text-white"
            activeStyle={{ color: "white" }}
            to={`/DetailsFilm/${phim.id}`}
          >
            Đặt vé
          </NavLink>
        </button>
      </div>
    </div>
  );
}
