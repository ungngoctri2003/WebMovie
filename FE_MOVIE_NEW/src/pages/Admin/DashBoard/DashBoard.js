import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Row, Col, Card, Spin, Select, Skeleton } from "antd";
import { Suspense } from "react";
import {
  fetchUserStatistics,
  fetchTicketRevenue,
  fetchComboStatistics,
  fetchFeedbackStatistics,
  fetchPointTransactions,
  fetchCinemaStatistics,
  fetchTopComboBuyers,
  fetchTopBuyingUsers,
} from "../../../redux/Actions/DashBoardAction";
import moment from "moment";
import { formatPrice } from "../../../utils/formatPrice";

const { Option } = Select;
const LazyBar = React.lazy(() =>
  import("react-chartjs-2").then((module) => ({ default: module.Bar }))
);
const LazyPie = React.lazy(() =>
  import("react-chartjs-2").then((module) => ({ default: module.Pie }))
);
const LazyTable = React.lazy(() =>
  import("antd").then((module) => ({ default: module.Table }))
);

export default function Dashboard() {
  const dispatch = useDispatch();
  const [selectedYear, setSelectedYear] = useState(moment().year());
  const [selectedMonth, setSelectedMonth] = useState(moment().month() + 1); // Months are 0-indexed

  const {
    userStatistics,
    ticketRevenue,
    comboStatistics,
    feedbackStatistics,
    pointTransactions,
    cinemaStatistics,
    topComboBuyers,
    topBuyingUsers,
  } = useSelector((state) => state.DashboardReducer);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          dispatch(fetchUserStatistics()),
          dispatch(fetchTicketRevenue(selectedYear, selectedMonth)),
          dispatch(fetchComboStatistics(selectedYear, selectedMonth)),
          dispatch(fetchFeedbackStatistics()),
          dispatch(fetchPointTransactions()),
          dispatch(fetchCinemaStatistics()),
          dispatch(fetchTopComboBuyers()),
          dispatch(fetchTopBuyingUsers()),
        ]);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, [dispatch, selectedYear, selectedMonth]);

  const userStatisticsData = useMemo(
    () => ({
      labels: ["Người Dùng Hoạt Động", "Người Dùng Bị Khóa"],
      datasets: [
        {
          data: [
            userStatistics?.activeUsers || 0,
            userStatistics?.blockedUsers || 0,
          ],
          backgroundColor: ["#36A2EB", "#FF6384"],
        },
      ],
    }),
    [userStatistics]
  );

  const ticketRevenueData = useMemo(
    () => ({
      labels: ["Tổng Vé Đã Bán", "Tổng Doanh Thu Vé"],
      datasets: [
        {
          label: "Doanh Thu (VNĐ)",
          data: [
            ticketRevenue?.totalTicketsSold || 0,
            ticketRevenue?.totalRevenue || 0,
          ],
          backgroundColor: ["#4BC0C0", "#FFCE56"],
        },
      ],
    }),
    [ticketRevenue]
  );

  const handleYearChange = (value) => {
    setSelectedYear(value);
  };

  const handleMonthChange = (value) => {
    setSelectedMonth(value);
  };

  const columnsTopComboBuyers = [
    {
      title: "Tên Người Dùng",
      dataIndex: "userName",
      key: "userName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Số Combo Đã Mua",
      dataIndex: "totalCombosBought",
      key: "totalCombosBought",
    },
  ];
  const columnsTopUsers = [
    {
      title: "Tên Người Dùng",
      dataIndex: "userName",
      key: "userName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Số Vé Đã Mua",
      dataIndex: "totalTicketsBought",
      key: "totalTicketsBought",
    },
  ];

  const isLoading = !userStatistics || !ticketRevenue || !comboStatistics;

  return (
    <Spin spinning={isLoading}>
      <div className="dashboard-container">
        <h2 className="text-center my-4 text-2xl font-bold text-gray-700 uppercase mb-5 mt-5">
          Dashboard
        </h2>

        <Row gutter={[16, 16]} className="m-5">
          <Col span={12}>
            {isLoading ? (
              <Skeleton.Input
                active
                style={{ width: "100%", height: "40px" }}
              />
            ) : (
              <Select
                value={selectedMonth}
                onChange={handleMonthChange}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  padding: "8px",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                  transition: "all 0.3s ease",
                }}
                placeholder="Chọn Tháng"
                className="custom-select"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <Option key={i + 1} value={i + 1}>
                    Tháng {i + 1}
                  </Option>
                ))}
              </Select>
            )}
          </Col>
          <Col span={12}>
            {isLoading ? (
              <Skeleton.Input
                active
                style={{ width: "100%", height: "40px" }}
              />
            ) : (
              <Select
                value={selectedYear}
                onChange={handleYearChange}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  padding: "8px",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                  transition: "all 0.3s ease",
                }}
                placeholder="Chọn Năm"
                className="custom-select"
              >
                {Array.from({ length: 10 }, (_, i) => moment().year() - i).map(
                  (year) => (
                    <Option key={year} value={year}>
                      Năm {year}
                    </Option>
                  )
                )}
              </Select>
            )}
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Card title="Tổng Người Dùng">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyPie
                    data={userStatisticsData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                    }}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
          <Col span={12}>
            <Card title="Doanh Thu Vé Theo Tháng">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyBar
                    data={ticketRevenueData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          type: "logarithmic",
                          beginAtZero: true,
                          ticks: {
                            callback: function (value) {
                              return value.toLocaleString();
                            },
                          },
                        },
                      },
                    }}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mt-5">
          <Col span={12}>
            <Card title="Doanh Thu Combo Theo Tháng">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyBar
                    data={{
                      labels: ["Tổng Combo Đã Bán", "Doanh Thu Combo"],
                      datasets: [
                        {
                          label: "Doanh Thu (VNĐ)",
                          data: [
                            comboStatistics?.totalCombosSold || 0,
                            comboStatistics?.totalRevenue || 0,
                          ],
                          backgroundColor: ["#FF6384", "#36A2EB"],
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          type: "logarithmic",
                          beginAtZero: true,
                          ticks: {
                            callback: function (value) {
                              return value.toLocaleString();
                            },
                          },
                        },
                      },
                    }}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
          <Col span={12}>
            <Card title="Phản Hồi và Điểm">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyBar
                    data={{
                      labels: ["Tổng Phản Hồi"],
                      datasets: [
                        {
                          label: "Số Lượng",
                          data: [feedbackStatistics?.totalFeedbacks || 0],
                          backgroundColor: ["#FFCE56"],
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          type: "logarithmic",
                          beginAtZero: true,
                          ticks: {
                            callback: function (value) {
                              return value.toLocaleString();
                            },
                          },
                        },
                      },
                    }}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mt-5">
          <Col span={12}>
            <Card title="Cụm Rạp và Rạp Chiếu">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyPie
                    data={{
                      labels: ["Tổng Cụm Rạp", "Tổng Rạp Chiếu"],
                      datasets: [
                        {
                          data: [
                            cinemaStatistics?.totalGroupCinemas || 0,
                            cinemaStatistics?.totalCinemas || 0,
                          ],
                          backgroundColor: ["#36A2EB", "#FF6384"],
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                    }}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
          <Col span={12}>
            <Card title="Thống Kê Điểm">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyBar
                    data={{
                      labels: ["Điểm Đã Thêm", "Điểm Đã Sử Dụng"],
                      datasets: [
                        {
                          label: "Số Điểm",
                          data: [
                            pointTransactions?.pointsAdded || 0,
                            pointTransactions?.pointsUsed || 0,
                          ],
                          backgroundColor: ["#4BC0C0", "#FF6384"],
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: {
                            callback: function (value) {
                              return value.toLocaleString();
                            },
                          },
                        },
                      },
                    }}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mt-5">
          <Col span={12}>
            <Card title="Người Dùng Mua Combo Nhiều Nhất">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyTable
                    columns={columnsTopComboBuyers}
                    dataSource={topComboBuyers}
                    rowKey="email"
                    pagination={false}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
          <Col span={12}>
            <Card title="Top Người Dùng Mua Vé Nhiều Nhất">
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 4 }} />
              ) : (
                <Suspense fallback={<Spin />}>
                  <LazyTable
                    columns={columnsTopUsers}
                    dataSource={topBuyingUsers}
                    rowKey="email"
                    pagination={false}
                  />
                </Suspense>
              )}
            </Card>
          </Col>
        </Row>
      </div>
    </Spin>
  );
}
