import {
  Col,
  Form,
  Input,
  Modal,
  Row,
  Table,
  DatePicker,
  TimePicker,
  message,
  InputNumber,
} from "antd";
import React, { useEffect, useState } from "react";
import Button from "../../../components/Button";
import { useDispatch } from "react-redux";
import { GetAllMovies } from "../../../apicalls/movies";
import { HideLoading, ShowLoading } from "../../../redux/loaderSlice";
import {
  AddShow,
  DeleteShow,
  GetAllShowsByTheatre,
} from "../../../apicalls/theatres";
import moment from "moment";

function Shows({ openShowsModal, setOpenShowsModal, theatre }) {
  const [view = "table", setView] = useState("table");
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const dispatch = useDispatch();

  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const moviesResponse = await GetAllMovies();
      if (moviesResponse.success) {
        setMovies(moviesResponse.data);
      } else {
        message.error(moviesResponse.message);
      }
      const showResponse = await GetAllShowsByTheatre({
        theatreId: theatre.id,
      });
      if (showResponse.success) {
        setShows(showResponse.data);
      } else {
        message.error(showResponse.message);
      }
      dispatch(HideLoading());
    } catch (error) {
      message.error(error.message);
      dispatch(HideLoading());
    }
  };

  const handleDelete = async (id) => {
    try {
      dispatch(ShowLoading());
      const response = await DeleteShow({ showId: id });
      if (response.success) {
        message.success(response.message);
        getData();
      } else {
        message.error(response.message);
      }
      dispatch(HideLoading());
    } catch (error) {
      message.error(error.message);
      dispatch(HideLoading());
    }
  };

  const handleAddShow = async (values) => {
    try {
      dispatch(ShowLoading());
      const response = await AddShow({
        name: values.name,
        date: values.date,
        time: values.time,
        ticketPrice: Number(values.ticketPrice),
        totalSeats: Number(values.totalSeats),
        movieId: Number(values.movie), // 👈 REQUIRED: pass as movieId
        theatreId: Number(theatre.id || theatre._id),
      });
      if (response.success) {
        message.success(response.message);
        getData();
        setView("table");
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(error.message);
      dispatch(HideLoading());
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const columns = [
    {
      title: "Show Name",
      dataIndex: "name",
    },
    {
      title: "Date",
      dataIndex: "date",
      render: (text, record) => {
        return moment(text).format("MMMM Do YYYY");
      },
    },
    {
      title: "Time",
      dataIndex: "time",
    },
    // {
    //   title: "Movie",
    //   dataIndex: "movie",
    //   render: (text, record) => {
    //     return record.movie.title;
    //   },
    // },
    {
  title: "Movie",
  dataIndex: "movie",
  render: (text, record) => {
    return record.movie?.title || "N/A";
  },
},

    {
      title: "Ticket Price",
      dataIndex: "ticketPrice",
    },
    {
      title: "Total Seats",
      dataIndex: "totalSeats",
    },
    {
      title: "Available Seats",
      dataIndex: "availableSeats",
      render: (type, record) => {
        return record.totalSeats - record.bookedSeats.length;
      },
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (text, record) => (
        <div className="flex gap-3 items-center">
          {record.bookedSeats.length === 0 && (
            <i
              className="ri-delete-bin-2-line "
              onClick={() => {
                handleDelete(record.id);
              }}
            ></i>
          )}
        </div>
      ),
    },
  ];

  return (
    <Modal
      title="SHOWS"
      open={openShowsModal}
      onCancel={() => setOpenShowsModal(false)}
      width={1400}
      footer={null}
    >
      <h1 className="text-primary text-xl uppercase mb-1">
        Theatre: {theatre.name}
      </h1>
      <hr />
      <div className="flex justify-between mt-1 mb-1 items-center">
        <h1 className="text-md uppercase">
          {view === "table" ? "Shows" : "Add Show"}
        </h1>
        {view === "table" && (
          <Button
            variant="outlined"
            title="Add Show"
            onClick={() => {
              setView("form");
            }}
          />
        )}
      </div>
      {view === "table" && <Table columns={columns} dataSource={shows} />}
      {view === "form" && (
        <Form layout="vertical" onFinish={handleAddShow}>
          <Row gutter={[16, 16]}>
            <Col span={8}>
              <Form.Item
                label="Show Name"
                name="name"
                rules={[{ required: true, message: "Please Input Show Name" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                label="Date"
                name="date"
                rules={[{ required: true, message: "Please Input Date" }]}
              >
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Time"
                name="time"
                rules={[{ required: true, message: "Please Input Time" }]}
              >
                <input type="time" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Movie"
                name="movie"
                rules={[{ required: true, message: "Please Input Movie" }]}
              >
                <select>
                  <option value="">Select Movie</option>
                  {movies.map((movie) => (
                    <option value={movie.id} key={movie.id}>
                      {movie.title}
                    </option>
                  ))}
                </select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Ticket Price"
                name="ticketPrice"
                rules={[
                  { required: true, message: "Please Input Ticket Price" },
                ]}
              >
                <input type="number" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Available Seats"
                name="totalSeats"
                rules={[
                  { required: true, message: "Please Input Total Seats" },
                ]}
              >
                <input type="number" />
              </Form.Item>
            </Col>
          </Row>
          <div className="flex justify-end gap-1">
            <Button
              variant="outlined"
              title="Cancel"
              onClick={() => {
                setView("table");
              }}
            />
            <Button variant="contained" title="Save" type="submit" />
          </div>
        </Form>
      )}
    </Modal>
  );
}

export default Shows;
