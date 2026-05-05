export const formatPrice = (price) => {
  let color = "";

  if (price < 1000) {
    color = "red";
  } else if (price < 10000) {
    color = "orange";
  } else if (price >= 10000) {
    color = "green";
  }

  return (
    <span style={{ color: color }}>
      {new Intl.NumberFormat("vi-VN").format(price)} VNĐ
    </span>
  );
};
export const formatPrice1 = (price) => {
  let color = "";
  return (
    <span style={{ color: color }}>
      {new Intl.NumberFormat("vi-VN").format(price)} VNĐ
    </span>
  );
};
export const formatDiem = (points) => {
  let color = "";

  if (points < 1000) {
    color = "red";
  } else if (points < 10000) {
    color = "orange";
  } else if (points >= 10000) {
    color = "green";
  }

  return (
    <span style={{ color: color }}>
      {new Intl.NumberFormat("vi-VN").format(points)} ĐIỂM
    </span>
  );
};
export const formatDiem1 = (price) => {
  return new Intl.NumberFormat("vi-VN").format(price) + " Điểm";
};
