import React from 'react'
import PageTitle from '../../components/PageTitle'
import { Tabs } from 'antd'
import MoviesList from './MoviesList'
import TheatreList from './TheatreList'

function Admin() {
  const items = [
    {
      key: "1",
      label: "Movies",
      children: (
        <>
          Movies
          <MoviesList />
        </>
      ),
    },
    {
      key: "2",
      label: "Theatres",
      children: (
        <>
          Theatres
          <TheatreList />
        </>
      ),
    },
  ];

  return (
    <div>
      <PageTitle title="Admin" />
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  );
}


export default Admin




