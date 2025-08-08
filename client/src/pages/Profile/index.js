import React from 'react';
import { Tabs } from 'antd';
import { useSelector } from 'react-redux';
import PageTitle from '../../components/PageTitle';
import TheatreList from './TheatreList';
import Bookings from './bookings';

const items = [
  {
    key: '1',
    label: 'Bookings',
    children: <Bookings />,
  },
  {
    key: '2',
    label: 'Theatres',
    children: <TheatreList />,
  },
];

const Profile = () => {
  const { user } = useSelector((state) => state.users); 

  return (
    <div className="p-2">
      <PageTitle title="Profile" />
      <Tabs defaultActiveKey="1" centered items={items} />
    </div>
  );
};

export default Profile;
