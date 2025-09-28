import React, { useState, useEffect, useCallback } from 'react';
import { Container, Form, Button, Row, Col, Card, Alert, InputGroup, Badge } from 'react-bootstrap';
//import { FaSearch, FaStar, FaSort } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


import { 
    getAllStoresForUser, 
    submitOrModifyRating 
} from '../Services/StoreService'; 


const RatingStars = ({ storeId, initialRating, onRate }) => {
    const [hoverRating, setHoverRating] = useState(0);

    
    const getStarColor = (starValue) => {
        if (hoverRating) {
            return starValue <= hoverRating ? "gold" : "lightgray";
        }
        return starValue <= initialRating ? "gold" : "lightgray";
    };

    return (
        <span className="rating-stars">
            {[1, 2, 3, 4, 5].map(rating => (
                <FaStar
                    key={rating}
                    color={getStarColor(rating)}
                    size={20}
                    style={{ cursor: 'pointer', margin: '0 2px' }}
                    onMouseEnter={() => setHoverRating(rating)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => onRate(storeId, rating)}
                    title={`Click to rate ${rating} stars`}
                />
            ))}
        </span>
    );
};


const NormalUserDashboard = () => {
    const navigate = useNavigate();
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState({ name: '', address: '' });
    const [loading, setLoading] = useState(true);
    // State for Sorting (Required by PDF: All tables should support sorting)
    const [storeSort, setStoreSort] = useState({ field: 'overallRating', direction: 'desc' });


    // --- Data Fetching Function ---
    const fetchStores = useCallback(async () => {
        setLoading(true);
        try {
            // API call to get all registered stores, passing current search/sort filters
            // ASSUMPTION: The backend returns an array of stores, and each store object 
            // includes the 'userSubmittedRating' for the logged-in user (if it exists).
            const response = await getAllStoresForUser(search, storeSort); 
            setStores(response.data); 
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch stores list.');
            setLoading(false);
        }
    }, [search, storeSort]);

    useEffect(() => {
        fetchStores();
    }, [fetchStores]);

    // --- Handler Functions ---

    const handleSearchChange = (e) => {
        setSearch({ ...search, [e.target.name]: e.target.value });
    };
    
    // Triggered when user clicks the search button (re-runs fetchStores via dependency array)
    const handleSearch = (e) => {
        e.preventDefault();
        fetchStores();
    };

    const handleRatingSubmission = async (storeId, newRating) => {
        try {
            // Service function handles both POST (new rating) and PUT (modification)
            await submitOrModifyRating(storeId, newRating); 
            
            toast.success(
                stores.find(s => s.id === storeId)?.userSubmittedRating 
                ? `Rating modified to ${newRating} stars! ✨`
                : `Rating of ${newRating} submitted successfully! 🎉`
            );
            
            // Optimistically update the local state to show the new rating immediately
            setStores(prevStores => 
                prevStores.map(store => 
                    store.id === storeId 
                        ? { ...store, userSubmittedRating: newRating } 
                        : store
                )
            );
            
            // Optionally, re-fetch the entire list to get updated OverallRating from the server
            // fetchStores(); 

        } catch (error) {
            toast.error('Failed to submit or modify rating. Please try again.');
            console.error(error);
        }
    };
    
    const handleStoreSort = (field) => {
        setStoreSort(prev => ({
            field: field,
            direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
        }));
    };
    
    const renderSortIcon = (currentField) => {
        if (storeSort.field !== currentField) return <FaSort size={12} className="ms-1 text-muted" />;
        return storeSort.direction === 'asc' 
            ? <span className="ms-1">▲</span> 
            : <span className="ms-1">▼</span>;
    };


    if (loading) return <Container className="py-5 text-center">Loading Stores...</Container>;

    return (
        <Container className="py-4">
            <h2 className="mb-4">Normal User Dashboard: Find and Rate Stores</h2>
            
            {/* Search Bar (Required: Search by Name and Address) */}
            <Card className="mb-4 p-3 shadow-sm">
                <Form onSubmit={handleSearch}>
                    <Row className="g-3">
                        <Col md={5}>
                            <InputGroup>
                                <Form.Control
                                    type="text"
                                    placeholder="Search by Store Name"
                                    name="name"
                                    value={search.name}
                                    onChange={handleSearchChange}
                                />
                            </InputGroup>
                        </Col>
                        <Col md={5}>
                            <Form.Control
                                type="text"
                                placeholder="Search by Address"
                                name="address"
                                value={search.address}
                                onChange={handleSearchChange}
                            />
                        </Col>
                        <Col md={2}>
                            <Button type="submit" variant="primary" className="w-100"><FaSearch /> Search</Button>
                        </Col>
                    </Row>
                </Form>
            </Card>

            {/* Store List Header with Sorting Options */}
            <Row className="mb-2">
                <Col>
                    <small className="text-muted">
                        Sort by: 
                        <Button variant="link" size="sm" onClick={() => handleStoreSort('name')} className="p-0 ms-2 text-decoration-none">
                            Name {renderSortIcon('name')}
                        </Button>
                        <Button variant="link" size="sm" onClick={() => handleStoreSort('overallRating')} className="p-0 ms-3 text-decoration-none">
                            Overall Rating {renderSortIcon('overallRating')}
                        </Button>
                        <Button variant="link" size="sm" onClick={() => handleStoreSort('userSubmittedRating')} className="p-0 ms-3 text-decoration-none">
                            Your Rating {renderSortIcon('userSubmittedRating')}
                        </Button>
                    </small>
                </Col>
            </Row>


            {/* Store List Display */}
            <Row>
                {stores.length > 0 ? (
                    stores.map(store => (
                        <Col md={6} lg={4} key={store.id} className="mb-4">
                            <Card className="h-100 shadow-sm">
                                <Card.Body>
                                    <Card.Title className="fw-bold">{store.name}</Card.Title>
                                    <Card.Text className="text-muted mb-3">
                                        {store.address}
                                    </Card.Text>
                                    
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        
                                        {/* Overall Rating Display */}
                                        <div>
                                            <small className="d-block text-secondary">Overall Store Rating:</small>
                                            <Badge bg="info" className="p-2">
                                                <FaStar /> 
                                                <span className="ms-1 fw-bold">
                                                    {store.overallRating ? store.overallRating.toFixed(1) : 'No Rating'}
                                                </span>
                                            </Badge>
                                        </div>

                                        {/* User's Submitted Rating Display */}
                                        <div className="text-end">
                                            <small className="d-block text-secondary">Your Current Rating:</small>
                                            <Badge bg={store.userSubmittedRating ? "success" : "secondary"} className="p-2">
                                                {store.userSubmittedRating || 'Unrated'}
                                            </Badge>
                                        </div>
                                    </div>
                                    
                                    <hr/>

                                    {/* Rating Submission/Modification (1-5 stars) */}
                                    <div className="text-center">
                                        <p className="mb-2 fw-semibold">Submit/Modify Your Rating (1-5):</p>
                                        <RatingStars
                                            storeId={store.id}
                                            initialRating={store.userSubmittedRating || 0}
                                            onRate={handleRatingSubmission}
                                        />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <Col><Alert variant="warning">No stores found matching your criteria.</Alert></Col>
                )}
            </Row>
        </Container>
    );
};

export default UserDashboard;