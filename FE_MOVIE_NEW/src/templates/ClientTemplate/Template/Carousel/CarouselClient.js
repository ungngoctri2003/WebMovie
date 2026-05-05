import React, { useEffect, useState } from "react";
import "./CarouselClient.css";
import { Carousel, Skeleton } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { DOMAIN_STATIC_FILE } from "../../../../utils/Settings/config";
import { GetBannerAction } from "../../../../redux/Actions/BannerAction";

export default function CarouselClient(props) {
  const dispatch = useDispatch();
  const { lstBanner } = useSelector((state) => state.BannerReducer);
  const [loading, setLoading] = useState(true); // State for skeleton loading

  const listBanenrActive = lstBanner?.filter((item) => item.isActive === true);

  useEffect(() => {
    dispatch(GetBannerAction());
    // Simulate loading effect
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer); // Cleanup timer
  }, [dispatch]);

  const contentStyle = {
    marginTop: "70px",
    height: "100%",
    color: "#fff",
    lineHeight: "160px",
    textAlign: "center",
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };

  return (
    <div>
      {loading ? (
        <Skeleton active paragraph={{ rows: 4 }} />
      ) : listBanenrActive?.length > 0 ? (
        <Carousel autoplay effect="cube">
          {listBanenrActive.map((item, index) => (
            <div key={index}>
              <div
                style={{
                  ...contentStyle,
                  cursor: "pointer",
                  backgroundImage: `url(${DOMAIN_STATIC_FILE}${item.image})`,
                }}
              >
                <img
                  className="w-full"
                  src={`${DOMAIN_STATIC_FILE}${item.image}`}
                  alt={`${DOMAIN_STATIC_FILE}${item.image}`}
                />
              </div>
            </div>
          ))}
        </Carousel>
      ) : (
        <Skeleton active paragraph={{ rows: 8 }} />
      )}
    </div>
  );
}
