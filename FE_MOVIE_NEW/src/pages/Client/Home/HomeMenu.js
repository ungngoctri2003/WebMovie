import React, { useState, memo } from "react";
import _ from "lodash";
import { Tabs, Skeleton } from "antd";
import moment from "moment-timezone"; // Import thêm moment-timezone
import { NavLink } from "react-router-dom";
import { history } from "../../../App";
import { DOMAIN_STATIC_FILE } from "../../../utils/Settings/config";
const { TabPane } = Tabs;

function HomeMenu(props) {
  const { lichChieu } = props;
  const [state] = useState({
    tabPosition: "left",
  });
  const [loading, setLoading] = useState(true); // State for skeleton loading

  // Simulate loading effect
  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer); // Cleanup timer
  }, []);

  return (
    <>
      {loading ? (
        <div className="p-4">
          <Skeleton active paragraph={{ rows: 4 }} />
          <Skeleton.Image
            style={{ width: 100, height: 100, margin: "16px 0" }}
          />
          <Skeleton active paragraph={{ rows: 6 }} />
        </div>
      ) : (
        <Tabs
          className="border rounded mx-2 mt-10 w-full max-h-screen overflow-auto"
          tabPosition={state.tabPosition}
        >
          {lichChieu?.map((item, index) => {
            return (
              <TabPane
                id={`group-${item.groupName}`}
                tab={
                  <div className="text-center">
                    <img
                      className="w-10 h-10 rounded-full object-cover "
                      src={`${DOMAIN_STATIC_FILE}${item.logo}`}
                      alt={`${DOMAIN_STATIC_FILE}${item.logo}`}
                    />
                    <p className="text-sm pt-2 dark:text-white truncate">
                      {item.groupName}
                    </p>
                  </div>
                }
                key={index}
              >
                <Tabs
                  className="w-full max-h-full overflow-auto"
                  tabPosition="top"
                >
                  {item.listRap?.map((rap, index) => {
                    return (
                      <TabPane
                        key={index}
                        className="w-full max-h-full overflow-auto"
                        tab={
                          <div className="flex items-center pb-2 border-b">
                            <img
                              className="h-12 w-12 rounded-full object-cover"
                              src={`${DOMAIN_STATIC_FILE}${rap.logo}`}
                              alt={`${DOMAIN_STATIC_FILE}${rap.logo}`}
                            />
                            <div className="ml-3">
                              <p className="text-sm font-semibold text-green-500 truncate">
                                {rap.name}
                              </p>
                              <p className="text-xs text-gray-500 truncate max-w-xs">
                                {rap.address}
                              </p>
                            </div>
                          </div>
                        }
                      >
                        {rap.listFilm
                          ?.filter(
                            (phim) =>
                              phim.lstShowDate && phim.lstShowDate.length > 0
                          ) // Lọc phim có lịch chiếu
                          .map((phim, index) => {
                            const groupedShowDates = phim.lstShowDate?.reduce(
                              (acc, time) => {
                                const formattedDate = moment(
                                  time.showDate
                                ).format("DD/MM/YYYY");
                                if (!acc[formattedDate]) {
                                  acc[formattedDate] = [];
                                }
                                acc[formattedDate].push(time);
                                return acc;
                              },
                              {}
                            );

                            return (
                              <div key={index} className="pb-4 mb-4 border-b">
                                <div className="flex items-start">
                                  <img
                                    onClick={() => {
                                      history.push(
                                        `/DetailsFilm/${phim.idFilm}`
                                      );
                                    }}
                                    className="w-16 h-16 cursor-pointer object-cover rounded-lg"
                                    src={`${DOMAIN_STATIC_FILE}${phim.imgFilm}`}
                                    alt={`${DOMAIN_STATIC_FILE}${phim.imgFilm}`}
                                  />
                                  <div className="ml-3">
                                    <p className="text-lg font-medium text-black dark:text-white truncate">
                                      {phim.nameFilm}
                                    </p>
                                  </div>
                                </div>
                                <div className="mt-4 space-y-6">
                                  {Object.keys(groupedShowDates)
                                    .sort(
                                      (a, b) =>
                                        moment(a, "DD/MM/YYYY") -
                                        moment(b, "DD/MM/YYYY")
                                    )
                                    .map((date, index) => (
                                      <div
                                        key={index}
                                        className="border rounded-lg p-4 shadow-md bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-800 dark:via-gray-700 dark:to-gray-900 transition-transform transform hover:scale-105 duration-300"
                                      >
                                        {/* Date Header */}
                                        <div className="text-xl font-semibold text-center text-blue-700 dark:text-blue-300 mb-4">
                                          {moment(date, "DD/MM/YYYY").format(
                                            "DD [tháng] MM [năm] YYYY"
                                          )}
                                        </div>

                                        {/* Showtimes */}
                                        <div className="flex flex-wrap justify-center gap-3">
                                          {groupedShowDates[date]
                                            .sort(
                                              (a, b) =>
                                                moment(a.showDate) -
                                                moment(b.showDate)
                                            )
                                            .map((time, idx) => (
                                              <NavLink
                                                id={`time-${time.id}`}
                                                to={`/checkout/${time.id}`}
                                                key={idx}
                                                className="group"
                                              >
                                                <button className="py-2 px-4 border border-blue-500 bg-white text-blue-600 rounded-2xl shadow-sm hover:bg-blue-500 hover:text-white hover:shadow-md transition-all duration-300 ease-in-out">
                                                  <span className="text-sm font-medium">
                                                    {moment(time.showDate)
                                                      .tz("Asia/Ho_Chi_Minh") // Chuyển sang múi giờ Việt Nam
                                                      .isValid()
                                                      ? moment(time.showDate)
                                                          .tz(
                                                            "Asia/Ho_Chi_Minh"
                                                          )
                                                          .format("HH:mm") // Hiển thị theo 24 giờ
                                                      : "Invalid Time"}
                                                  </span>
                                                </button>
                                              </NavLink>
                                            ))}
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              </div>
                            );
                          })}
                      </TabPane>
                    );
                  })}
                </Tabs>
              </TabPane>
            );
          })}
        </Tabs>
      )}
    </>
  );
}

export default memo(HomeMenu);
