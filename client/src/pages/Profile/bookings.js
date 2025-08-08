import React, { useEffect, useState } from "react";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from "../../redux/loaderSlice";
import { message, Row, Col } from "antd";
import { GetBookingsOfUser } from "../../apicalls/bookings";
import moment from "moment";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await GetBookingsOfUser();
      if (response.success) {
        setBookings(response.data);
      } else {
        message.error(response.message);
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <Row gutter={[16, 16]}>
        {bookings.map((booking) => (
          <Col span={12} key={booking.id}>
            <div className="card p-2 flex justify-between uppercase">
              <div>
                <h1 className="text-xl">
                  {booking?.Show?.Movie?.title} ({booking?.Show?.Movie?.language})
                </h1>
                <div className="divider"></div>
                <h1 className="text-sm">
                  {booking?.Show?.Theatre?.name} ({booking?.Show?.Theatre?.address})
                </h1>
                <h1 className="text-sm">
                  Date & Time:{" "}
                  {booking?.Show?.date
                    ? moment(booking.Show.date).format("MMM Do YYYY")
                    : "N/A"}{" "}
                  -{" "}
                  {booking?.Show?.time
                    ? moment(booking.Show.time, "HH:mm").format("hh:mm A")
                    : "N/A"}
                </h1>
                <h1 className="text-sm">
                  Amount : ₹{" "}
                  {booking?.Show?.ticketPrice && booking.seats
                    ? booking.Show.ticketPrice * booking.seats.length
                    : 0}
                </h1>
                <h1 className="text-sm">Booking ID: {booking.id}</h1>
              </div>

              <div>
                <img
                  src={booking?.Show?.Movie?.poster}
                  alt="Poster"
                  height={100}
                  width={200}
                  className="br-1"
                />
                <h1 className="text-sm">Seats: {booking?.seats?.join(", ")}</h1>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Bookings;
