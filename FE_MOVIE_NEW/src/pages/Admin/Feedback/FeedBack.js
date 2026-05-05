import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Input,
  Modal,
  message,
  Spin,
  DatePicker,
  Skeleton,
  Tag,
  Popconfirm,
} from "antd";
import { DeleteOutlined, MailOutlined } from "@ant-design/icons";
import { feedbackServices } from "../../../services/FeedbackService";
import moment from "moment";

const { RangePicker } = DatePicker;

export default function Admin() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [reply, setReply] = useState("");
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [dateRange, setDateRange] = useState([null, null]);

  useEffect(() => {
    fetchFeedbacks(); // Lấy dữ liệu ban đầu
  }, []);

  const fetchFeedbacks = async (dates) => {
    setLoading(true);
    try {
      const data = {};
      if (dates && dates[0] && dates[1]) {
        data.startDate = dates[0].format("YYYY-MM-DD");
        data.endDate = dates[1].format("YYYY-MM-DD");
      }
      const response = await feedbackServices.getFeedbacks(data); // Sử dụng body thay vì query
      setFeedbacks(response?.data?.feedbacks || []);
    } catch (error) {
      console.error("Lỗi khi lấy phản hồi:", error);
      message.error("Lỗi khi lấy phản hồi");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchFeedbacks(dateRange);
  };

  const handleReply = async () => {
    if (!selectedFeedback || !reply.trim()) return;

    setSending(true);
    try {
      await feedbackServices.replyFeedback({
        id: selectedFeedback.id,
        email: selectedFeedback.email,
        replyMessage: reply,
      });
      message.success("Tin nhắn đã được gửi thành công");
      setReply("");
      setIsModalVisible(false);
      fetchFeedbacks(); // Làm mới danh sách sau khi phản hồi
    } catch (error) {
      console.error("Lỗi khi gửi phản hồi:", error);
      message.error("Lỗi khi gửi phản hồi");
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await feedbackServices.deleteFeedback(id);
      message.success("Đã xóa phản hồi thành công");
      fetchFeedbacks(); // Làm mới lại danh sách phản hồi sau khi xóa
    } catch (error) {
      console.error("Lỗi khi xóa phản hồi:", error);
      message.error("Lỗi khi xóa phản hồi");
    } finally {
      setLoading(false);
    }
  };

  const showReplyModal = (feedback) => {
    setSelectedFeedback(feedback);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setReply("");
  };

  const columns = [
    {
      title: "STT",
      key: "index",
      render: (text, record, index) => (
        <Tag
          color="blue"
          className=" font-semibold "
          style={{ borderRadius: "8px" }}
        >
          {index + 1}
        </Tag>
      ),
      sorter: (a, b) => a.id - b.id,
      defaultSortOrder: "descend",
      align: "center",
      width: "5%",
    },
    {
      title: "Tên",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortDirections: ["descend"],
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
      width: "15%",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (text) => <span className="text-gray-600">{text}</span>,
      width: "20%",
    },
    {
      title: "Cụm rạp",
      dataIndex: "cumRap",
      key: "cumRap",
      render: (text) => <span className="text-gray-600">{text}</span>,
      width: "15%",
    },
    {
      title: "Rạp chiếu",
      dataIndex: "rapChieu",
      key: "rapChieu",
      render: (text) => <span className="text-gray-600">{text}</span>,
      width: "15%",
    },
    {
      title: "Ngày nhận",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => (
        <span className="text-gray-600">
          {moment(text).format("YYYY-MM-DD")}
        </span>
      ),
      align: "center",
      width: "10%",
    },
    {
      title: "Nội dung",
      dataIndex: "message",
      key: "message",
      render: (text) => (
        <div
          style={{
            whiteSpace: "pre-wrap",
            wordWrap: "break-word",
            maxWidth: "400px",
          }}
        >
          {text}
        </div>
      ),
      width: "25%",
    },
    {
      title: "Hành động",
      key: "action",
      align: "center",
      width: "15%",
      render: (_, record) => (
        <div className="flex justify-around items-center">
          <Button
            type="primary"
            icon={<MailOutlined />}
            onClick={() => showReplyModal(record)}
          >
            Phản hồi
          </Button>
          <Popconfirm
            title="Bạn có muốn xóa phản hồi này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="danger" icon={<DeleteOutlined />} className="ml-2">
              Xóa
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h2 className="text-center my-4 text-2xl font-bold text-gray-700">
        DANH SÁCH PHẢN HỒI
      </h2>

      <div className="mb-5 text-center">
        <RangePicker
          format="YYYY-MM-DD"
          onChange={(dates) => setDateRange(dates)}
        />
        <Button type="primary" onClick={handleSearch} className="ml-3">
          Tìm kiếm
        </Button>
      </div>

      {loading ? (
        <Skeleton active paragraph={{ rows: 4 }} />
      ) : (
        <Table
          columns={columns}
          dataSource={feedbacks}
          rowKey="id"
          bordered
          pagination={{ pageSize: 5 }}
        />
      )}

      <Modal
        title="Phản hồi khách hàng"
        visible={isModalVisible}
        onOk={handleReply}
        onCancel={handleCancel}
        okText={sending ? <Spin /> : "Gửi"}
        cancelText="Hủy"
        okButtonProps={{ disabled: sending }}
      >
        <p>
          <strong>Tên:</strong> {selectedFeedback?.name}
        </p>
        <p>
          <strong>Email:</strong> {selectedFeedback?.email}
        </p>
        <p>
          <strong>Cụm rạp:</strong> {selectedFeedback?.cumRap}
        </p>
        <p>
          <strong>Rạp chiếu:</strong> {selectedFeedback?.rapChieu}
        </p>
        <p>
          <strong>Ngày nhận:</strong> {selectedFeedback?.createdAt}
        </p>
        <p>
          <strong>Nội dung:</strong> {selectedFeedback?.message}
        </p>
        <Input.TextArea
          placeholder="Nhập phản hồi của bạn"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          rows={4}
        />
      </Modal>
    </div>
  );
}
