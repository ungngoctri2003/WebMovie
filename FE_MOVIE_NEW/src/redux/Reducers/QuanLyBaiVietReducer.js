import { POSTS_EDIT, SET_POSTS } from "../Types/QuanLyBaiVietType";
import { Post } from "../../_core/Models/PostModel";

const initialState = {
  lstPosts: [],
  postEdit: new Post(),
};

// eslint-disable-next-line import/no-anonymous-default-export
export default (state = initialState, action) => {
  switch (action.type) {
    case SET_POSTS: {
      state.lstPosts = action.dataPosts;
      return { ...state };
    }
    case POSTS_EDIT: {
      state.postEdit = action.postEdit;
      return { ...state };
    }
    default:
      return state;
  }
};
