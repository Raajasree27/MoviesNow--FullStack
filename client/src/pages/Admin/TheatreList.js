import React, { useEffect, useState } from "react";
import { Table, message } from "antd";
import moment from "moment";
import { useDispatch } from "react-redux";
import { ShowLoading, HideLoading } from "../../redux/loaderSlice";
import { GetAllTheatres, UpdateTheatre } from "../../apicalls/theatres";

function TheatreList() {
  const [theatres, setTheatres] = useState([]);
  const dispatch = useDispatch();

  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await GetAllTheatres();
      if (response.success) {
        setTheatres(response.data);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(error.message);
    } finally {
      dispatch(HideLoading());
    }
  };

  const handleStatusChange = async (theatre) => {
    try {
      dispatch(ShowLoading());
      const response = await UpdateTheatre({
        theatreId: theatre.id,
        ...theatre,
        isActive: !theatre.isActive,
      });
      if (response.success) {
        message.success(response.message);
        getData();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(error.message);
    } finally {
      dispatch(HideLoading());
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
    },
    {
      title: "Address",
      dataIndex: "address",
    },
    {
      title: "Owner",
      dataIndex: "owner",
      render: (text, record) => {
        return record.owner ? record.owner.name : "N/A";
      },
    },
    {
      title: "Status",
      dataIndex: "isActive",
      render: (text, record) => {
        return text ? "Active" : "Pending / Blocked";
      },
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      render: (text) => {
        return moment(text).format("DD-MM-YYYY hh:mm A");
      },
    },
    {
      title: "Actions",
      dataIndex: "actions",
      render: (text, record) => (
        <div className="flex gap-3">
          {record.isActive ? (
            <span className="underline cursor-pointer text-red-500" onClick={() => handleStatusChange(record)}>
              Block
            </span>
          ) : (
            <span className="underline cursor-pointer text-green-600" onClick={() => handleStatusChange(record)}>
              Approve
            </span>
          )}
        </div>
      ),
    },
  ];

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <Table columns={columns} dataSource={theatres} rowKey="id" /> 
    </div>
  );
}

export default TheatreList;





