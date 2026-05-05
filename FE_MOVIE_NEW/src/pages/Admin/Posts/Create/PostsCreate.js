import React, { useState } from "react";
import { Form, Input } from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { themBaiVietAction } from "../../../../redux/Actions/QuanLyBaiVietAction";

export default function PostCreate(props) {
  const [srcImg, setSrcImg] = useState("");
  const dispatch = useDispatch();
  const { userLogin } = useSelector((state) => state.QuanLyNguoiDungReducer);
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: "",
      content: "",
      image: {},
      userId: userLogin.id,
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Tiêu đề không được trống !"),
      content: Yup.string().required("Nội dung không được trống !"),
    }),
    onSubmit: (values) => {
      let formData = new FormData();
      for (var key in values) {
        if (key !== "image") {
          formData.append(key, values[key]);
        } else {
          formData.append("posts", values.image, values.image.name);
        }
      }
      dispatch(themBaiVietAction(formData));
    },
  });

  const handleFile = (e) => {
    // Lấy file từ event
    const file = e.target.files[0];
    if (
      file.type === "image/jpeg" ||
      file.type === "image/jpg" ||
      file.type === "image/png"
    ) {
      // Tạo đối tượng để đọc file
      let reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        setSrcImg(e.target.result);
      };
      formik.setFieldValue("image", file);
    }
  };

  return (
    <div className="my-10">
      <h3 className="text-2xl text-center">Thêm Bài Viết</h3>
      <Form
        onSubmitCapture={formik.handleSubmit}
        labelCol={{
          span: 4,
        }}
        wrapperCol={{
          span: 14,
        }}
        layout="horizontal"
        initialValues={{
          size: "default",
        }}
        size="default"
      >
        <Form.Item label="Tiêu Đề">
          <Input name="title" onChange={formik.handleChange} />
          {formik.errors.title && formik.touched.title && (
            <p className="m-0 mt-1 text-red-600">{formik.errors.title}</p>
          )}
        </Form.Item>
        <Form.Item label="Nội Dung">
          <Input.TextArea
            name="content"
            onChange={formik.handleChange}
            rows={4}
          />
          {formik.errors.content && formik.touched.content && (
            <p className="m-0 mt-1 text-red-600">{formik.errors.content}</p>
          )}
        </Form.Item>
        <Form.Item label="Hình Ảnh">
          <input
            type="file"
            name="image"
            onChange={handleFile}
            accept=".jpg, .jpeg, .png"
          />
          <br />
          <img
            style={{ width: 150, height: 150 }}
            src={srcImg}
            alt={`${srcImg}...`}
          />
        </Form.Item>
        <div className="text-center">
          <button
            className="border bg-sky-300 text-white border-white px-5 py-2 rounded"
            type="submit"
          >
            Thêm
          </button>
        </div>
      </Form>
    </div>
  );
}
