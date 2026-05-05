import { baseServices } from "./baseServices";

export class QuanLyBaiVietServices extends baseServices {
  // eslint-disable-next-line no-useless-constructor
  constructor() {
    super();
  }

  layDanhSachBaiViet = () => {
    return this.get(`/posts`);
  };

  themBaiViet = (dataCreate) => {
    return this.post(`/posts`, dataCreate);
  };

  xoaBaiViet = (id) => {
    return this.delete(`/posts/${id}`);
  };

  chiTietBaiViet = (id) => {
    return this.get(`/posts/${id}`);
  };

  capNhatBaiViet = (id, dataUpdate) => {
    return this.put(`/posts/${id}`, dataUpdate);
  };
}

export const quanLyBaiVietServices = new QuanLyBaiVietServices();
