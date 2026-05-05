import { history } from "../../App";
import { quanLyBaiVietServices } from "../../services/QuanLyBaiVietServices";
import { POSTS_EDIT, SET_POSTS } from "./../Types/QuanLyBaiVietType";
import { message } from "antd";
import { DISPLAY_LOADING, HIDDEN_LOADING } from "../Types/LoadingType";

export const layDanhSachBaiVietAction = () => {
  return async (dispatch) => {
    try {
      const result = await quanLyBaiVietServices.layDanhSachBaiViet();
      if (result.status === 200) {
        dispatch({
          type: SET_POSTS,
          dataPosts: result.data,
        });
        dispatch({
          type: HIDDEN_LOADING,
        });
      }
    } catch (error) {
      dispatch({
        type: HIDDEN_LOADING,
      });
      message.error("ERROR");
    }
  };
};

export const themBaiVietAction = (baiVietCreate) => {
  return async (dispatch) => {
    try {
      dispatch({
        type: DISPLAY_LOADING,
      });
      const result = await quanLyBaiVietServices.themBaiViet(baiVietCreate);
      if (result.status === 201) {
        dispatch({
          type: HIDDEN_LOADING,
        });
        message.success("Thêm Thành Công");
        history.push(`/Admin/Posts`);
      }
    } catch (error) {
      dispatch({
        type: HIDDEN_LOADING,
      });
      message.error("Thất Bại");
    }
  };
};

export const xoaBaiVietAction = (id) => {
  return async (dispatch) => {
    try {
      dispatch({
        type: DISPLAY_LOADING,
      });
      const result = await quanLyBaiVietServices.xoaBaiViet(id);
      if (result.status === 200) {
        dispatch(layDanhSachBaiVietAction());
        dispatch({
          type: HIDDEN_LOADING,
        });
        message.success("Xóa thành công");
      }
    } catch (error) {
      dispatch({
        type: HIDDEN_LOADING,
      });
      message.error("Thất bại");
    }
  };
};

export const chiTietBaiVietAction = (id) => {
  return async (dispatch) => {
    try {
      dispatch({
        type: DISPLAY_LOADING,
      });
      const result = await quanLyBaiVietServices.chiTietBaiViet(id);
      if (result.status === 200) {
        dispatch({
          type: POSTS_EDIT,
          postEdit: result.data,
        });
        dispatch({
          type: HIDDEN_LOADING,
        });
      }
    } catch (error) {
      dispatch({
        type: HIDDEN_LOADING,
      });
    }
  };
};

export const capNhatBaiVietAction = (id, postEdit) => {
  return async (dispatch) => {
    try {
      dispatch({
        type: DISPLAY_LOADING,
      });
      const result = await quanLyBaiVietServices.capNhatBaiViet(id, postEdit);
      if (result.status === 200) {
        dispatch({
          type: HIDDEN_LOADING,
        });
        message.success("Cập nhật thành công");
        history.push(`/Admin/Posts`);
      } else {
        message.error("Thất bại");
      }
    } catch (error) {
      dispatch({
        type: HIDDEN_LOADING,
      });
      message.error("Thất Bại");
    }
  };
};
