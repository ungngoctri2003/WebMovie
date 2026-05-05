import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../App";
import { layDanhSachCumRapAction } from "../../../redux/Actions/QuanLyCumRapAction";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Skeleton,
} from "@mui/material";
import { motion } from "framer-motion";

export default function GroupCinemaClient(props) {
  const { lstGroupCinemas } = useSelector((state) => state.QuanLyCumRapReducer);
  const dispatch = useDispatch();
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const [loading, setLoading] = useState(true); // State for skeleton loading

  useEffect(() => {
    dispatch(layDanhSachCumRapAction());
    // Simulate loading effect
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer); // Cleanup timer
  }, [dispatch]);

  useEffect(() => {
    // Check if theme exists in localStorage, else default to light
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const renderHeThongRap = () => {
    if (loading) {
      // Render skeletons while loading
      return Array.from(new Array(8)).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          <Skeleton
            variant="rectangular"
            height={200}
            sx={{ borderRadius: 2 }}
          />
          <Skeleton variant="text" sx={{ mt: 2, width: "80%", mx: "auto" }} />
        </Grid>
      ));
    }

    return lstGroupCinemas?.map((cumRap, index) => (
      <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
        >
          <Card
            sx={{
              cursor: "pointer",
              borderRadius: 2,
              boxShadow: 2,
              "&:hover": {
                transform: "translateY(-8px)",
                transition: "transform 0.3s ease-in-out",
              },
              backgroundColor: isDarkMode ? "#333" : "#fff", // Card background color changes based on theme
            }}
            onClick={() => {
              history.push(`SystemCinema/${cumRap.id}`);
            }}
          >
            <Box
              sx={{
                backgroundImage: `url(${DOMAIN_STATIC_FILE}${cumRap.logo})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                height: 200,
                borderRadius: "8px 8px 0 0",
              }}
            >
              <img
                src={`${DOMAIN_STATIC_FILE}${cumRap.logo}`}
                alt={cumRap.logo}
                style={{
                  visibility: "hidden", // Hides the image while the background image is visible
                }}
              />
            </Box>
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  textAlign: "center",
                  color: isDarkMode ? "white" : "text.primary", // Text color changes based on theme
                }}
              >
                {cumRap.groupName}
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      </Grid>
    ));
  };

  return (
    <div className="dark:bg-slate-900">
      <section
        style={{
          padding: "24px 0",
        }}
      >
        <div className="container px-5 py-24 mx-auto">
          <Grid container spacing={2} justifyContent="center">
            {renderHeThongRap()}
          </Grid>
        </div>
      </section>
    </div>
  );
}
