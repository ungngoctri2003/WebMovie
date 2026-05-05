import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { quanLyPhongServices } from "../../../services/QuanLyPhongServices";
import { quanLyRapChieuServices } from "../../../services/QuanLyRapChieuServices";
import { chiTietRapAction } from "./../../../redux/Actions/QuanLyRapChieuAction";
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Container,
  Divider,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";

export default function DetailsCinema(props) {
  const dispatch = useDispatch();
  const { rapChieuEdit } = useSelector((state) => state.QuanLyRapChieuReducer);
  const [state, setState] = useState({ lstRoom: [] });

  useEffect(() => {
    async function fetchDetails() {
      try {
        dispatch(chiTietRapAction(props.match.params.id));
        const resultRoom = await quanLyPhongServices.layPhongTheoIDCinema(
          props.match.params.id
        );
        if (resultRoom.status === 200) {
          setState({ ...state, lstRoom: resultRoom.data });
        }
      } catch (error) {
        console.log(error);
      }
    }

    fetchDetails();
  }, [dispatch, props.match.params.id]);

  return (
    <Container sx={{ py: 10 }} className="dark:bg-gray-900 dark:text-gray-100">
      <Box
        sx={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 2 }}
        className=""
      >
        <motion.div
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardContent>
              <Typography
                variant="h4"
                color="textPrimary"
                className="dark:text-white"
              >
                {rapChieuEdit.name}
              </Typography>
              <Typography
                variant="body1"
                color="textSecondary"
                paragraph
                className="dark:text-gray-300"
              >
                <strong>Địa điểm: </strong>
                {rapChieuEdit.address}
              </Typography>
              <Typography
                variant="body1"
                color="textSecondary"
                paragraph
                className="dark:text-gray-300"
              >
                <strong>Email: </strong>cskh@tixvn.com
              </Typography>
              <Typography
                variant="h6"
                color="textPrimary"
                className="dark:text-white"
              >
                Danh Sách Phòng :
              </Typography>
              <List>
                {state.lstRoom?.map((room, index) => (
                  <ListItem key={index}>
                    <Typography className="dark:text-gray-300">
                      - {room.roomName}
                    </Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <Box sx={{ padding: 2 }}>
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardContent>
                <Typography
                  variant="h5"
                  color="textPrimary"
                  className="dark:text-white"
                >
                  Quy Định Giá Vé
                </Typography>
                <Divider sx={{ my: 2 }} className="dark:bg-gray-700" />
                <List>
                  <ListItem>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="dark:text-gray-300"
                    >
                      – Giá vé trẻ em áp dụng cho trẻ em có chiều cao dưới 1,3m.
                      Yêu cầu trẻ em có mặt khi mua vé. Trẻ em dưới 0,7m sẽ được
                      miễn phí vé khi mua cùng 01 vé người lớn đi kèm theo.
                      Không áp dụng kèm với chương trình khuyến mãi ưu đãi về
                      giá vé khác.
                    </Typography>
                  </ListItem>
                  <ListItem>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="dark:text-gray-300"
                    >
                      – Giá vé thành viên U22 chỉ áp dụng cho thành viên dưới 22
                      tuổi khi mua vé. Không áp dụng kèm với chương trình khuyến
                      mãi ưu đãi về giá vé khác. Mỗi thẻ thành viên U22 được áp
                      dụng giá vé ưu đãi tối đa 02 vé/ngày.
                    </Typography>
                  </ListItem>
                  <ListItem>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="dark:text-gray-300"
                    >
                      – Ngày lễ: 1/1, Giổ Tổ Hùng Vương 10/3 Âm Lịch, 30/4, 1/5,
                      2/9.
                    </Typography>
                  </ListItem>
                  <ListItem>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="dark:text-gray-300"
                    >
                      – Giá vé Tết Âm Lịch sẽ được áp dụng riêng.
                    </Typography>
                  </ListItem>
                  <ListItem>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="dark:text-gray-300"
                    >
                      – Suất chiếu đặc biệt áp dụng giá vé theo khung giờ của
                      ngày. Không áp dụng các giá vé ưu đãi dành cho U22,
                      Privilege Voucher/Staff Voucher, Happy Day. Trong trường
                      hợp Suất chiếu đặc biệt cùng ngày với Happy Day sẽ áp dụng
                      giá vé của Thứ 3.
                    </Typography>
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Box>
        </motion.div>
      </Box>
    </Container>
  );
}
