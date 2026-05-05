import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { quanLyRapChieuServices } from "../../../services/QuanLyRapChieuServices";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import { history } from "./../../../App";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function SystemCinema(props) {
  const dispatch = useDispatch();
  const [state, setState] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await quanLyRapChieuServices.layRapChieuTheoMaCumRap(
          props.match.params.id
        );
        if (result.status === 200) {
          setState(result.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchData(); // Fetch data when the component mounts
  }, [props.match.params.id]);

  return (
    <div className="dark:bg-gray-900 dark:text-gray-100">
      <section style={{ padding: "20px 0" }}>
        <div className="container px-5 mx-auto">
          <Typography
            variant="h3"
            align="center"
            color="textPrimary"
            className="dark:text-gray-100"
          >
            Hệ Thống Rạp
          </Typography>

          <Grid
            container
            spacing={2}
            justifyContent="center"
            sx={{ marginTop: 4 }}
          >
            {state?.map((cinema, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: index * 0.1,
                  }}
                >
                  <Card
                    sx={{
                      borderRadius: 2,
                      boxShadow: 3,
                      cursor: "pointer",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        transition: "transform 0.3s ease-in-out",
                      },
                    }}
                    className="dark:bg-gray-800 dark:border-gray-700"
                    onClick={() => {
                      history.push(`/DetailsCinema/${cinema.id}`);
                    }}
                  >
                    <Box
                      sx={{
                        backgroundImage: `url(${DOMAIN_STATIC_FILE}${cinema.logo})`,
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        height: 200,
                        borderRadius: "8px 8px 0 0",
                      }}
                      className="dark:bg-gray-700"
                    >
                      <img
                        src={`${DOMAIN_STATIC_FILE}${cinema.logo}`}
                        alt={cinema.name}
                        style={{ visibility: "hidden" }} // Hide the image as the background is visible
                      />
                    </Box>
                    <CardContent>
                      <Typography
                        variant="h6"
                        sx={{ textAlign: "center", color: "text.primary" }}
                        className="dark:text-gray-100"
                      >
                        {cinema.name}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </div>
      </section>
    </div>
  );
}
