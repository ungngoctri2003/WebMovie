import React, { useEffect, useState } from "react";
import {
  Card,
  Avatar,
  Button,
  Divider,
  Tooltip,
  Typography,
  Skeleton,
} from "@mui/material";
import {
  CommentOutlined,
  LikeOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { layDanhSachBaiVietAction } from "../../../redux/Actions/QuanLyBaiVietAction";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
import { NavLink } from "react-router-dom/cjs/react-router-dom";
import { motion } from "framer-motion";

const FeedPage = () => {
  const dispatch = useDispatch();
  const { lstPosts } = useSelector((state) => state.QuanLyBaiVietReducer);
  const userLogin = JSON.parse(sessionStorage.getItem("USER_LOGIN"));

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true); // State for skeleton loading

  useEffect(() => {
    dispatch(layDanhSachBaiVietAction());
    // Simulate loading effect
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer); // Cleanup timer
  }, [dispatch]);

  useEffect(() => {
    if (lstPosts?.length > 0) {
      const formattedPosts = lstPosts.map((post) => ({
        id: post.id,
        author: post.userName || "Unknown",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        title: post.title,
        content: post.content,
        updatedAt: dayjs(post.updatedAt).format("DD-MM-YYYY"),
        image: post.image_url,
        likes: 0,
        comments: 0,
      }));
      setPosts(formattedPosts);
    }
  }, [lstPosts]);

  const renderSkeleton = () => {
    return Array.from(new Array(5)).map((_, index) => (
      <Card
        key={index}
        className="mb-8 dark:bg-slate-800 dark:border-gray-700"
        sx={{
          maxWidth: 600,
          bgcolor: "white",
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", padding: "8px" }}>
          <Skeleton variant="circular" width={40} height={40} />
          <div style={{ marginLeft: "16px", width: "100%" }}>
            <Skeleton variant="text" width="50%" />
            <Skeleton variant="text" width="30%" />
          </div>
        </div>
        <Divider className="dark:bg-gray-700" />
        <div style={{ padding: "16px" }}>
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="100%" />
          <Skeleton
            variant="rectangular"
            height={200}
            sx={{ borderRadius: 2, mt: 2 }}
          />
        </div>
      </Card>
    ));
  };

  const renderPost = (post) => (
    <motion.div
      key={post.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Card
        className="mb-8 dark:bg-slate-800 dark:border-gray-700"
        sx={{
          maxWidth: 600,
          bgcolor: "white",
          boxShadow: 3,
          borderRadius: 2,
          "&:hover": {
            boxShadow: 6,
            transform: "scale(1.02)",
            transition: "all 0.3s ease-in-out",
          },
        }}
        variant="outlined"
      >
        <div
          className="dark:bg-slate-900"
          style={{ display: "flex", alignItems: "center", padding: "8px" }}
        >
          <Avatar
            src={userLogin.avatar}
            alt={userLogin.userName}
            sx={{ width: 40, height: 40 }}
          />
          <div style={{ marginLeft: "16px" }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: 600 }}
              className="dark:text-white"
            >
              {userLogin.userName}
            </Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              className="dark:text-gray-400"
            >
              {post.updatedAt}
            </Typography>
          </div>
        </div>

        <Divider className="dark:bg-gray-700" />

        <div style={{ padding: "16px" }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", marginBottom: "8px" }}
            className="dark:text-white"
          >
            {post.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{ marginBottom: "16px" }}
            className="dark:text-gray-300"
          >
            {post.content}
          </Typography>

          {post.image && (
            <img
              src={`${DOMAIN_STATIC_FILE}${post.image}`}
              alt="Post"
              style={{
                width: "100%",
                borderRadius: "8px",
                objectFit: "cover",
                transition: "transform 0.3s ease-in-out",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
          )}

          <Divider sx={{ my: 2 }} className="dark:bg-gray-700" />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex" }}>
              <Tooltip title="Like">
                <Button
                  startIcon={<LikeOutlined />}
                  sx={{
                    color: "gray",
                    "&:hover": { color: "blue" },
                    fontSize: "16px",
                  }}
                  className="dark:text-gray-300"
                >
                  {post.likes}
                </Button>
              </Tooltip>
              <Tooltip title="Comment">
                <Button
                  startIcon={<CommentOutlined />}
                  sx={{
                    color: "gray",
                    "&:hover": { color: "green" },
                    fontSize: "16px",
                  }}
                  className="dark:text-gray-300"
                >
                  {post.comments}
                </Button>
              </Tooltip>
              <Tooltip title="Share">
                <Button
                  startIcon={<ShareAltOutlined />}
                  sx={{
                    color: "gray",
                    "&:hover": { color: "purple" },
                    fontSize: "16px",
                  }}
                  className="dark:text-gray-300"
                />
              </Tooltip>
            </div>

            <Button
              variant="contained"
              color="primary"
              sx={{ "&:hover": { transform: "scale(1.05)" } }}
            >
              <NavLink
                to="/home"
                style={{ color: "white", textDecoration: "none" }}
              >
                Đặt vé ngay
              </NavLink>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div
      className="dark:bg-slate-900 bg-white"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        className="dark:bg-slate-900"
        style={{
          width: "100%",
          maxWidth: "800px",
          padding: "20px",
          marginTop: "50px",
        }}
      >
        {loading ? renderSkeleton() : posts.map(renderPost)}
      </div>
    </div>
  );
};

export default FeedPage;
