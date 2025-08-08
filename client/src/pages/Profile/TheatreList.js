import React, { useEffect, useState } from 'react';
import { Table, message } from 'antd';
import moment from 'moment';
import Button from '../../components/Button';
import { useDispatch, useSelector } from 'react-redux';
import { ShowLoading, HideLoading } from '../../redux/loaderSlice';
import { DeleteTheatre, GetAllTheatres, GetAllTheatresByOwner } from '../../apicalls/theatres';
import TheatreForm from './TheatreForm';
import Shows from './Shows';

function TheatreList() {
  const { user } = useSelector((state) => state.users);
  const [theatres, setTheatres] = useState([]);
  const [showTheatreFormModel, setShowTheatreFormModel] = useState(false);
  const [selectedTheatre, setSelectedTheatre] = useState(null);
  const [formType, setFormType] = useState('add');
  const[openShowsModal,setOpenShowsModal]=useState(false);


  const dispatch = useDispatch();

  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await GetAllTheatresByOwner({
        owner: user.id,
      });
      if (response.success) {
        setTheatres(response.data);
      } else {
        message.error(response.message);
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      dispatch(ShowLoading())
      const response = await DeleteTheatre({ theatreId:id });
      if (response.success) {
        message.success(response.message);
        getData();
      } else {
        message.error(response.message);
      }
      dispatch(HideLoading())
    } catch (error) {
      dispatch(HideLoading())
      message.error(error.message)
    }
  }
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
    },
    {
      title: 'Address',
      dataIndex: 'address',
    },
    {
      title:'status',
      dataIndex:"isActive",
      render: (text, record) => {
        if(text){
          return 'Active'
        }
        else{
          return 'Pending / Blocked'
        }
    }},
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      render: (text, record) => {
        return moment(record.createdAt).format('DD-MM-YYYY hh:mm A');
      },
    },
    {
      title: 'Actions',
      dataIndex: 'actions',
      render: (text, record) => (
        <div className="flex gap-3 items-center">
          <i className="ri-delete-bin-2-line "
            onClick={() => {
              handleDelete(record.id);
            }}></i>
          <i
            className="ri-edit-2-line"
            onClick={() => {
              setSelectedTheatre(record);
              setFormType('edit');
              setShowTheatreFormModel(true);
            }}
          ></i>
          {record.isActive && <span className='underline'
          onClick={()=>{
            setSelectedTheatre(record)
            setOpenShowsModal(true);

          }}
          >shows</span>}
        </div>
      ),
    },
  ];

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <div className="flex justify-end mb-1">
        <Button
          title="Add Theatre"
          variant="outlined"
          onClick={() => {
            setSelectedTheatre(null);
            setFormType('add');
            setShowTheatreFormModel(true);
          }}
        />
      </div>

      <Table columns={columns} dataSource={theatres} rowKey="_id" />
      {showTheatreFormModel && (
      <TheatreForm
        showTheatreFormModel={showTheatreFormModel}
        setShowTheatreFormModel={setShowTheatreFormModel}
        formType={formType}
        setFormType={setFormType}
        selectedTheatre={selectedTheatre}
        setSelectedTheatre={setSelectedTheatre}
        getData={getData}
      />
      )}
      {openShowsModal && <Shows
        openShowsModal={openShowsModal}
        setOpenShowsModal={setOpenShowsModal}
        theatre={selectedTheatre}
      />}
    </div>
  );
}

export default TheatreList;
