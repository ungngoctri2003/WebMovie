import React, { useState, Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  capNhatBaiVietAction,
  chiTietBaiVietAction,
} from "../../../../redux/Actions/QuanLyBaiVietAction";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Form, Input } from "antd";
import { DOMAIN_STATIC_FILE } from "../../../../utils/Settings/config";

export default function PostEdit(props) {
  const dispatch = useDispatch();
  const { postEdit } = useSelector((state) => state.QuanLyBaiVietReducer);
  useEffect(() => {
    const { id } = props.match.params;
    dispatch(chiTietBaiVietAction(id));
  }, [dispatch, props.match.params]);

  const [srcImg, setSrcImg] = useState("");
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: postEdit.title,
      content: postEdit.content,
      image: null,
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Không được trống !"),
      content: Yup.string().required("Nội dung không được trống !"),
    }),
    onSubmit: (values) => {
      let formData = new FormData();
      for (var key in values) {
        if (key !== "image") {
          formData.append(key, values[key]);
        } else {
          if (values[key] !== null)
            formData.append("posts", values.image, values.image.name);
        }
      }
      dispatch(capNhatBaiVietAction(props.match.params.id, formData));
    },
  });

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (
      file.type === "image/jpeg" ||
      file.type === "image/jpg" ||
      file.type === "image/png"
    ) {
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
      <h3 className="text-2xl text-center">Sửa Bài Viết</h3>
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
          <Input
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
          />
          {formik.errors.title && formik.touched.title && (
            <p className="m-0 mt-1 text-red-600">{formik.errors.title}</p>
          )}
        </Form.Item>
        <Form.Item label="Nội Dung">
          <Input.TextArea
            name="content"
            value={formik.values.content}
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
            src={
              srcImg === ""
                ? `${DOMAIN_STATIC_FILE}${postEdit.image_url}`
                : srcImg
            }
            alt={postEdit.title}
          />
        </Form.Item>
        <div className="text-center">
          <button
            className="border bg-yellow-300 text-white border-white px-5 py-2 rounded"
            type="submit"
          >
            Cập Nhật
          </button>
        </div>
      </Form>
    </div>
  );
}
