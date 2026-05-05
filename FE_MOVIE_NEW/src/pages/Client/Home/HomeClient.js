import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, useAnimation } from "framer-motion"; // Import Framer Motion
import { useInView } from "react-intersection-observer"; // Intersection Observer Hook
import MultipleRow from "../../../components/ReactSlick/MultipleRow";
import { lichChieuTheoHeThongRap } from "../../../redux/Actions/QuanLyLichChieuAction";
import { layDanhSachPhimAction } from "../../../redux/Actions/QuanLyPhimAction";
import CarouselClient from "../../../templates/ClientTemplate/Template/Carousel/CarouselClient";
import HomeMenu from "./HomeMenu";

export default function HomeClient(props) {
  const { lstPhim } = useSelector((state) => state.QuanLyPhimReducer);
  const { showTime } = useSelector((state) => state.QuanLyLichChieuReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    dispatch(layDanhSachPhimAction());
    dispatch(lichChieuTheoHeThongRap());
  }, []);

  // Animation Variants for elements when they come into view
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  // Framer Motion Animation Controls
  const controls = useAnimation();

  // Intersection Observer Hook for scroll-triggered animations
  const { ref: carouselRef, inView: carouselInView } = useInView({
    triggerOnce: true,
    threshold: 0.5, // Trigger when 50% of the element is visible
  });

  const { ref: menuRef, inView: menuInView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  // Trigger animation when element comes into view
  useEffect(() => {
    if (carouselInView) {
      controls.start("visible");
    }
  }, [carouselInView, controls]);

  useEffect(() => {
    if (menuInView) {
      controls.start("visible");
    }
  }, [menuInView, controls]);

  return (
    <div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        transition={{ duration: 1 }}
        ref={carouselRef} // Attach to CarouselClient
      >
        <CarouselClient />
      </motion.div>

      <motion.div
        className="px-14 dark:bg-slate-900"
        initial="hidden"
        animate="visible"
        variants={variants}
        transition={{ delay: 0.5, duration: 1.2 }}
      >
        <MultipleRow arrPhim={lstPhim} />
      </motion.div>

      <motion.div
        ref={menuRef} // Attach to HomeMenu
        initial="hidden"
        animate="visible"
        variants={variants}
        transition={{ delay: 1, duration: 1.5 }}
      >
        <HomeMenu lichChieu={showTime} />
      </motion.div>
    </div>
  );
}
