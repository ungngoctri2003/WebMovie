import React, { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import { DatePicker, Table, Statistic, Row, Col } from "antd";
import moment from "moment";
import * as XLSX from "xlsx/xlsx.mjs";
import { quanLyTicketServices } from "./../../../services/QuanLyTicketServices";
import { formatPrice } from "../../../utils/formatPrice";

export default function HomeTicketsSold() {
  const [ticketsSold, setTicketsSold] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [selectedDate, setSelectedDate] = useState(moment());
  const [state, setState] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [dataByDay, setDataByDay] = useState([]);

  // Fetch data for monthly revenue
  const fetchData = async (year) => {
    try {
      const result = await quanLyTicketServices.toTal(year);
      if (result.status === 200) {
        let arr = [];
        result.data.forEach((element) => {
          arr = [...arr, element.total];
        });
        setState(arr);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch data for daily revenue
  const fetchDataByDay = async (year, month) => {
    try {
      const result = await quanLyTicketServices.toTalByDay(year, month);
      if (result.status === 200) {
        let arr = [];
        result.data.forEach((element) => {
          arr = [...arr, element.total];
        });
        setDataByDay(arr);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch ticket data for a specific date
  const fetchTicketsSold = async (date) => {
    const year = date.year();
    const month = date.month() + 1; // Months start from 0
    const day = date.date();
    try {
      const result = await quanLyTicketServices.layTicketTheoNgay(
        year,
        month,
        day
      );
      if (result.status === 200) {
        setTicketsSold(result.data.combos);
        setTotalAmount(result.data.totalAmount);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const columns = [
    {
      title: "Người Mua",
      dataIndex: "userName",
      key: "userName",
      width: "15%",
    },
    {
      title: "Tên Phim",
      dataIndex: "nameFilm",
      key: "nameFilm",
      width: "15%",
    },
    {
      title: "Tên Ghế",
      dataIndex: "seatNames",
      key: "seatNames",
      width: "15%",
    },
    {
      title: "Show chiếu",
      dataIndex: "showDate",
      key: "showDate",
      render: (text) => {
        return <p>{moment(text).format("DD/MM/YYYY hh:mm A")}</p>;
      },
      width: "16%",
    },
    {
      title: "Rạp",
      dataIndex: "cinemaName",
      key: "cinemaName",
      width: "15%",
    },
    {
      title: "Phòng",
      dataIndex: "roomName",
      key: "roomName",
      width: "15%",
    },
    {
      title: "Giá",
      dataIndex: "totalPrice",
      key: "totalPrice",
      render: (text) => formatPrice(text), // Giả sử bạn có hàm formatPrice để định dạng giá
      width: "15%",
    },
  ];

  useEffect(() => {
    fetchData(selectedYear);
    fetchDataByDay(selectedYear, selectedMonth);
  }, [selectedYear, selectedMonth]);

  useEffect(() => {
    fetchTicketsSold(selectedDate); // Fetch tickets on component mount
  }, [selectedDate]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    fetchTicketsSold(date);
  };

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
  };

  // Export monthly revenue report
  const exportExcelByMonth = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      state.map((total, index) => ({
        Tháng: `Tháng ${index + 1}`,
        DoanhThu: total,
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Báo cáo doanh thu theo tháng"
    );

    // Export Excel file
    XLSX.writeFile(workbook, `BaoCaoDoanhThu_Theo_Thang_${selectedYear}.xlsx`);
  };

  // Export daily revenue report
  const exportExcelByDay = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      ticketsSold.map((ticket) => ({
        "Người Mua": ticket.userName,
        "Tên Phim": ticket.nameFilm,
        Ghế: ticket.seatNames,
        Rạp: ticket.cinemaName,
        Phòng: ticket.roomName,
        Giá: formatPrice(ticket.price),
        "Ngày Tạo": moment(ticket.createdAt).format("DD/MM/YYYY HH:mm"),
      }))
    );

    const workbook = XLSX.utils.book_new();
    const sheetName = `DoanhThu_${moment(selectedDate).format("DDMMYYYY")}`;
    const sanitizedSheetName = sheetName.replace(/[\\/:*?[|\]]/g, "_");
    XLSX.utils.book_append_sheet(workbook, worksheet, sanitizedSheetName);

    // Export Excel file
    XLSX.writeFile(
      workbook,
      `BaoCaoDoanhThu_${moment(selectedDate).format("DD_MM_YYYY")}.xlsx`
    );
  };

  return (
    <div className="px-10">
      <div className="">
        <h1 className="text-center my-4 text-2xl font-bold text-gray-700 uppercase">
          Thống kê vé
        </h1>

        <Row className="mb-4" justify="center text-center">
          <Col>
            <DatePicker
              defaultValue={selectedDate}
              onChange={handleDateChange}
              format="DD/MM/YYYY"
            />
            <select
              id="month"
              value={selectedMonth}
              onChange={handleMonthChange}
              className="mx-2 p-[5px] rounded-sm"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                <option key={month} value={month}>
                  Tháng {month}
                </option>
              ))}
            </select>
            <select
              id="year"
              value={selectedYear}
              onChange={handleYearChange}
              className="mr-2 p-[5px]"
            >
              {Array.from(
                { length: 10 },
                (_, i) => new Date().getFullYear() - i
              ).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>

            <Col className="my-5">
              <button
                className="bg-blue-500 text-white mx-1 py-2 px-4 rounded ml-4 mb-2"
                onClick={exportExcelByDay}
              >
                Xuất báo cáo ngày
              </button>
              <button
                className="bg-blue-500 text-white mx-1 py-2 px-4 rounded"
                onClick={exportExcelByDay}
              >
                Xuất báo cáo tháng
              </button>
              <button
                className="bg-blue-500 text-white mx-1 py-2 px-4 rounded mr-2 mb-2"
                onClick={exportExcelByMonth}
              >
                Xuất báo cáo năm
              </button>
            </Col>

            <Col>
              <Statistic
                title="Tổng Tiền Đã Bán"
                value={totalAmount}
                suffix="VND"
              />
            </Col>
          </Col>
        </Row>

        <Table
          columns={columns}
          dataSource={ticketsSold}
          rowKey="id"
          pagination={false}
        />
      </div>

      {/* Biểu đồ doanh thu theo ngày trong tháng */}

      <div className="mt-10 flex justify-around items-start">
        <div className="w-1/2 px-4">
          <h4 className="text-center text-xl uppercase text-sky-500">
            Doanh Thu Tháng {selectedMonth}
          </h4>
          <div className="my-5 text-center">
            <Line
              data={{
                labels: Array.from({ length: 31 }, (_, i) => `Ngày ${i + 1}`),
                datasets: [
                  {
                    label: "Số tiền kiếm được (VNĐ)",
                    borderColor: "#3e95cd",
                    backgroundColor: "rgba(62, 149, 205, 0.2)",
                    data: dataByDay,
                    fill: true,
                  },
                ],
              }}
              options={{
                legend: { display: false },
                title: {
                  display: true,
                  text: `Doanh Thu Trong Tháng ${selectedMonth}, ${selectedYear}`,
                },
              }}
            />
          </div>
        </div>
        <div className="w-1/2 px-4">
          <h4 className="text-center text-xl uppercase text-sky-500">
            Doanh Thu Năm {selectedYear}
          </h4>
          {/* Biểu đồ doanh thu theo tháng */}
          <Bar
            data={{
              labels: [
                "1",
                "2",
                "3",
                "4",
                "5",
                "6",
                "7",
                "8",
                "9",
                "10",
                "11",
                "12",
              ],
              datasets: [
                {
                  label: "Số tiền kiếm được (VNĐ)",
                  backgroundColor: [
                    "#3e95cd",
                    "#8e5ea2",
                    "#3cba9f",
                    "#e8c3b9",
                    "#c45850",
                    "#ffee58",
                    "#f4511e",
                    "#78909c",
                    "#00e676",
                    "#880e4f",
                    "#006064",
                    "#f50057",
                  ],
                  data: state,
                },
              ],
            }}
            options={{
              legend: { display: false },
              title: {
                display: true,
                text: `Số tiền kiếm được trong năm ${selectedYear}`,
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
