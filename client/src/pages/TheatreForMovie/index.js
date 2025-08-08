import React, { useEffect } from 'react'
import { useState } from 'react'
import { Col, Input, Row } from 'antd';
import { message } from 'antd';
import { HideLoading, ShowLoading } from '../../redux/loaderSlice';
import { GetMovieById } from '../../apicalls/movies';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import { GetAllTheatresByMovie } from "../../apicalls/theatres";


function TheatreForMovie() {

  //get date from the query string
  const tempDate = new URLSearchParams(window.location.search).get("data")
  const [date, setDate] = useState(tempDate || moment().format("YYYY-MM-DD"))


  const [movie, setMovie] = useState([])
  const [theatres, setTheatres] = useState([])
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const params = useParams()
  const getData = async () => {
    try {
      dispatch(ShowLoading())
      const response = await GetMovieById(params.id);
      if (response.success) {
        setMovie(response.data)
      } else {
        message.error(response.message)
      }
      dispatch(HideLoading())
    }
    catch (error) {
      dispatch(HideLoading())
      message.error(error.message)
    }
  }

  const getTheatres = async () => {
    try {
      dispatch(ShowLoading());
      const response = await GetAllTheatresByMovie({ date, movie: params.id });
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


  useEffect(() => {
    getData();
  }, [])

  useEffect(() => {
    getTheatres();
  }, [date]);
  return (
    movie && (
      <div >
        {/* movie information */}
        <div className='flex justify-between mb-2'>
          <div>
            <h1 className='text-2xl uppercase'>{movie.title} ({movie.language})</h1>
            <h1 className='text-md'>Duration:{movie.duration} mins</h1>
            <h1 className='text-md'>Release Date:{moment(movie.releaseDate).format("MMM Do YYY")}</h1>
            <h1 className='text-md'>Genre:{movie.genre}</h1>

          </div>

          <div>
            <h1 className='text-md'>Select Date</h1>
            <input type='date' min={moment().format("YYYY-MM-DD")} value={date} onChange={(e) => {
              setDate(e.target.value)
              navigate(`/movie/${params.id}?data=${e.target.value}`)
            }} />
          </div>
        </div><hr />
        {/* movie theatre */}
        <div className='mt-1'>
          <h1 className='text-xl uppercase'>Theaters</h1>
        </div>

        <div className="mt-1 flex flex-col gap-1">
          {theatres.map((theatre) => (
            <div className="card p-2">
              <h1 className="text-md uppercase">{theatre.name}</h1>
              <h1 className="text-sm">Address : {theatre.address}</h1>

              <div className="divider"></div>

              <div className="flex gap-2">
                {theatre.shows
                  .sort(
                    (a, b) => moment(a.time, "HH:mm") - moment(b.time, "HH:mm")
                  )
                  .map((show) => (
                    <div
                      className="card p-1 cursor-pointer"
                      onClick={() => {
                        navigate(`/book-show/${show.id}`);
                      }}
                    >
                      <h1 className="text-sm">
                        {moment(show.time, "HH:mm").format("hh:mm A")}
                      </h1>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  )
}

export default TheatreForMovie