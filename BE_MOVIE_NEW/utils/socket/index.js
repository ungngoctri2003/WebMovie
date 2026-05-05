const { Server } = require("socket.io");
const { Seats, Rooms, Users, Messages, sequelize } = require("../../models");
const { QueryTypes } = require("sequelize");

const io = new Server();
const Socket = {
  emit: function (event, data) {
    io.sockets.emit(event, data);
  },
  leave: function (event) {
    io.sockets.socketsLeave(event);
  },
  toEmit: function (event, data) {
    io.sockets.to(event).emit("connectRoom", data);
  },
  on: function (event, data) {
    io.sockets.on(event, data);
  },
};
// Socket đặt ghế
io.on("connection", function (socket) {
  //! join room
  socket.on("join-room", async (data) => {
    const { room, user } = data;
    socket.join(room);
  });
  //! leave room
  socket.on("leaveRroom", async (data) => {
    const { room, user, seats } = data;
    let ids = [];
    seats.forEach((element) => {
      ids.push(element.id);
    });
    await Seats.update(
      { keepSeat: null },
      {
        where: {
          id: ids,
        },
      }
    );
    socket.leave(room);
    socket.broadcast.to(room).emit("receive-order-seat", seats);
  });
  //! choice seat
  socket.on("choice-seat", async (data) => {
    const { room, seat, user } = data;
    const _seat = await Seats.findOne({ where: { id: seat.id } });
    if (_seat.keepSeat) {
      _seat.keepSeat = null;
    } else {
      _seat.keepSeat = user.id;
    }
    await _seat.save();
    socket.broadcast.to(room).emit("receive-order-seat", _seat);
  });
  socket.on("orderTicket_success", (data) => {
    console.log("---------------------------------------------data", data);
    const { room } = data;
    socket.broadcast.to(room).emit("receive-order-seat", room);
  });

  // Socket chat

  //! Rời phòng (leave room)
  socket.on("leave-room", (data) => {
    const { room, user } = data;
    socket.leave(room); // Rời khỏi room
    console.log(`${user.userName} left room: ${room}`);

    // Thông báo người dùng đã rời phòng
    socket.broadcast
      .to(room)
      .emit("user-left", { user, message: `${user.name} has left the chat.` });
  });

  //! Gửi tin nhắn
  socket.on("send-message", async (data) => {
    const { room, message, user } = data;
    console.log(`Message from ${user.userName} in room ${room}: ${message}`);

    // Lưu tin nhắn vào cơ sở dữ liệu (nếu cần)
    await Messages.create({
      room,
      userId: user.id,
      username: user.userName,
      message,
    });

    // Gửi tin nhắn đến tất cả user trong room
    const messages = await Messages.findAll({
      where: { room },
      order: [["createdAt", "ASC"]],
    });
    socket.broadcast
      .to(room)
      .emit("receive-message", { user, message, messages });
  });

  //! Ngắt kết nối
  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});

module.exports = {
  Socket,
  io,
};
