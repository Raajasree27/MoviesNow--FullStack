import React, { useEffect } from 'react'
import Button from '../../components/Button'
import { useState } from 'react'
import MoviesForm from './MoviesForm'
import moment from "moment";
import { message, Table } from 'antd';
import { HideLoading, ShowLoading } from '../../redux/loaderSlice';
import { DeleteMovie, GetAllMovies } from '../../apicalls/movies';
import { useDispatch } from 'react-redux';




function MoviesList() {
    const [movies, setMovies] = useState([])
    const [showMovieFormModal, setShowMovieFormModal] = useState(false)
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [formType, setFormType] = useState('add')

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

    const handleDelete = async (movieId) => {
        try {
            dispatch(ShowLoading())
            const response = await DeleteMovie({ movieId });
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
            title: "Poster",
            dataIndex: "poster",
            render: (text, record) => {
                return <img src={record.poster} alt="poster" height={60} width={80} className='br-1' />
            }
        },
        {
            title: "Name",
            dataIndex: "title",
        },

        {
            title: "Description",
            dataIndex: "description",
        },
        {
            title: "Duration",
            dataIndex: "duration",
        },
        {
            title: "Genre",
            dataIndex: "genre",
        },
        {
            title: "Language",
            dataIndex: "language",
        },
        {
            title: "Release Date",
            dataIndex: "releaseDate",
            render: (text, record) => {
                return moment(record.releaseDate).format("DD-MM-YYYY")
            }
        },
        {
            title: "Actions",
            dataIndex: "actions",
            render: (text, record) => {
                return <div className='flex gap-3'>
                    <i className="ri-delete-bin-2-line "
                        onClick={() => {
                            handleDelete(record.id);
                        }}></i>
                    <i className="ri-edit-2-line "
                        onClick={() => {
                            setSelectedMovie(record);
                            setFormType("edit")
                            setShowMovieFormModal(true);

                        }}
                    ></i>

                </div>
            }
        }
    ]

    useEffect(() => {
        getData();
    }, [])

    return (
        <div>
            <div className="flex justify-end mb-1" >
                <Button onClick={() => {
                    setShowMovieFormModal(true)
                    // setSelectedMovie(null)
                    setFormType('add')
                }}
                    title="Add Movie"
                    variant="outlined"

                />
            </div>
            <Table columns={columns} dataSource={movies} />
            {showMovieFormModal && (
                <MoviesForm
                    showMovieFormModal={showMovieFormModal}
                    setShowMovieFormModal={setShowMovieFormModal}
                    selectedMovie={selectedMovie}
                    setSelectedMovie={setSelectedMovie}
                    formType={formType}
                    getData={getData}
                />
            )}
        </div>
    )
}

export default MoviesList