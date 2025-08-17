import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';
import fetchData from '../../Data'

const Product = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData()
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const cardItem = (item) => {
        return (
            <div className="card my-5 py-4" key={item.id} style={{width: "18rem"}}>
                <img src={item.image} className="card-img-top" alt={item.title}/>
                    <div className="card-body text-center">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="lead">${item.price}</p>
                        <NavLink to={`/products/${item.id}`} className="btn btn-outline-primary">Buy Now</NavLink>
                    </div>
            </div>
        );
    }

    if (loading) return <div className="text-center my-5">Loading...</div>;
    if (error) return <div className="text-center my-5 text-danger">{error}</div>;

    return (
        <div>
            <div className="container py-5">
                <div className="row">
                    <div className="col-12 text-center">
                        <h1>Product</h1>
                        <hr />
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row justify-content-around">
                    {products.map(cardItem)}
                </div>
            </div>
        </div>
    )
}

export default Product
