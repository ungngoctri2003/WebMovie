import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import Slider from "react-slick";
import { Skeleton } from "antd";
import {
  ALL_PHIM,
  PHIM_DANG_CHIEU,
  PHIM_SAP_CHHIEU,
} from "../../redux/Types/QuanLyPhimType";
import Phim from "../Film/Film";
import styleSlick from "./MultipleRow.module.css";

function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} ${styleSlick["slick-prev"]}`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    ></div>
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} ${styleSlick["slick-prev"]}`}
      style={{ ...style, display: "block", left: "-50px" }}
      onClick={onClick}
    ></div>
  );
}

const typeNormalBtn =
  "px-6 py-2 text-gray-700 dark:text-gray-50 border border-gray-300 dark:border-gray-700 rounded-full transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-black dark:hover:text-white";
const activeBtn =
  "px-6 py-2 bg-indigo-500 text-white border border-indigo-500 rounded-full transition-all duration-300 shadow-lg";

export default function MultipleRow(props) {
  const dispatch = useDispatch();
  const [isActive, setIsActive] = useState(0);
  const [loading, setLoading] = useState(true); // State for skeleton loading

  useEffect(() => {
    // Simulate loading effect
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer); // Cleanup timer
  }, []);

  const renderPhim = () => {
    return props.arrPhim
      .filter((item) => item.isActive) // Lọc các phim có isActive = true
      .map((item, index) => {
        return <Phim key={index} phim={item} />;
      });
  };

  const optionFilms = [
    {
      title: "Tất cả",
      action: ALL_PHIM,
      idx: 0,
    },
    {
      title: "Phim Sắp Chiếu",
      action: PHIM_SAP_CHHIEU,
      idx: 1,
    },
    {
      title: "Phim Đang Chiếu",
      action: PHIM_DANG_CHIEU,
      idx: 2,
    },
  ];

  const settings = {
    className: "center variable-width",
    infinite: false,
    centerPadding: "0px",
    slidesToShow: 4,
    speed: 600,
    rows: 1,
    slidesPerRow: 2,
    variableWidth: false,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesPerRow: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesPerRow: 1,
        },
      },
    ],
  };

  return (
    <div className="my-16">
      {/* Layout for optionFilms */}
      <div className="flex justify-center items-center space-x-4 mb-6">
        {loading
          ? Array.from({ length: optionFilms.length }).map((_, idx) => (
              <Skeleton.Button
                key={idx}
                active
                style={{ width: 100, height: 40 }}
              />
            ))
          : optionFilms.map((item) => (
              <button
                key={item.idx}
                onClick={() => {
                  setIsActive(item.idx);
                  dispatch({
                    type: item.action,
                  });
                }}
                className={isActive === item.idx ? activeBtn : typeNormalBtn}
              >
                {item.title}
              </button>
            ))}
      </div>

      <Slider {...settings}>{renderPhim()}</Slider>
    </div>
  );
}
