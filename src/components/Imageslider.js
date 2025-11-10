import React, { useState } from 'react';
import './styles.css';
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs';

export default function Imageslider({ url, limit = 5, page = 1 }) {


    const [images, setImages] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [errormsg, setErrormsg] = useState(null);
    const fetchimages = async (geturl) => {
        try {
            const response = await fetch(`${geturl}?page=${page}1&limit=${limit}`);
            const data = await response.json();
            if (data) {
                setImages(data);
                setLoading(false);
            }
            console.log(data);
        } catch (error) {
            setErrormsg(error.message);
            setLoading(false);
        }
    }
    useState(() => {
        if (url !== " ") fetchimages(url);
    }, [url])
    if (loading) {
        return <h2>Loading...</h2>
    }
    if (errormsg !== null) {
        return <div>errormsg occured !{errormsg}</div>
    }

    function handelprevious() {
        setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
    }
    function handlenext() {
        setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
    }
    return (
        <>
            <div className="container">
                <BsArrowLeftCircleFill onClick={handelprevious} className='arrow arrow-left' />
                {
                    images && images.length ?
                        images.map((imageItem, index) => (
                            <img
                                key={imageItem.id}
                                alt={imageItem.download_url}
                                src={imageItem.download_url}
                                className={currentIndex === index ? 'current-image' : 'hide-current-image '} />
                        ))
                        : null
                }
                <BsArrowRightCircleFill onClick={handlenext} className='arrow arrow-right' />
                <span className='circle-indicators'>
                    {images && images.length ?
                        images.map((_, index) =>
                            <button
                                key={index} className={currentIndex === index ?
                                    'current-indicator'
                                    : 'current-indicator inactive-indicator'} onClick={() => setCurrentIndex(index)}>
                            </button>

                        ) : null}

                </span>
            </div>
        </>
    )
}