import React, { useEffect } from 'react'
import { useState } from 'react'
import { Col, Input, Row } from 'antd';
import { message } from 'antd';
import { HideLoading, ShowLoading } from '../../redux/loaderSlice';
import { DeleteMovie, GetAllMovies } from '../../apicalls/movies';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';




function Home() {
    const [searchText, setSearchText] = useState("");
    const [movies, setMovies] = useState([])
    const navigate=useNavigate()
    const dispatch = useDispatch()
    const getData = async () => {
        try {
            dispatch(ShowLoading())
            const response = await GetAllMovies();
            if (response.success) {
                setMovies(response.data)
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

    useEffect(() => {
        getData();
    }, [])

    return (

        <div>
            <Input
        className="search-input"
        placeholder="Search for movies"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
            <Row gutter={[20]} className='mt-2'>
                {movies .filter((movie) => movie.title.toLowerCase().includes(searchText.toLowerCase()))
                 .map((movie) => (
                    <Col span={6} key={movie.id}>
                        <div className=' card flex-col gap-1 cursor-pointer' onClick={()=>
                            navigate(`/movie/${movie.id}?date=${moment().format("YYYY-MM-DD")}`)
                        }>
                            <img src={movie.poster} alt='' style={{ width: '100%', height: '300px', objectFit: 'cover' }} />

                             <div className='flex justify-center p-1'>
                            <h1 className='text-md uppercase'>{movie.title}</h1>
                        </div>

                        </div>
                       
                    </Col>
                ))}
            </Row>
        </div>
    )
}

export default Home