import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Alert, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { FaStar, FaUser, FaSort } from 'react-icons/fa';


import { 
    getOwnerStoreData, 
    getStoreRatingSubmissions 
} from '../Services/OwnerService';

const StoreOwnerDashboard = () => {
    
    const OWNER_STORE_ID = 'owner-store-123'; 

    const [storeData, setStoreData] = useState({
        storeName: 'Loading Store Name...',
        averageRating: null,
    });
    const [ratingUsers, setRatingUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    
    const [ratingSort, setRatingSort] = useState({ field: 'submittedAt', direction: 'desc' });

    useEffect(() => {
        fetchOwnerData();
    }, [ratingSort]);

    const fetchOwnerData = async () => {
        setLoading(true);
        try {
            
            const storeResponse = await getOwnerStoreData(OWNER_STORE_ID); 
            setStoreData(storeResponse.data); 

            
            const ratingsResponse = await getStoreRatingSubmissions(OWNER_STORE_ID, ratingSort);
            
            
            setRatingUsers(ratingsResponse.data); 

        } catch (error) {
            toast.error('Failed to fetch store dashboard data.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleRatingSort = (field) => {
        setRatingSort(prev => ({
            field: field,
            direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
        }));
    };
    
    const renderSortIcon = (currentField) => {
        if (ratingSort.field !== currentField) return <FaSort size={12} className="ms-1 text-muted" />;
        return ratingSort.direction === 'asc' 
            ? <span className="ms-1">▲</span> 
            : <span className="ms-1">▼</span>;
    };


    if (loading) {
        return <Container className="py-5 text-center">Loading Store Owner Dashboard...</Container>;
    }
    
    const displayRating = storeData.averageRating ? storeData.averageRating.toFixed(2) : 'N/A';

    return (
        <Container className="py-4">
            <h2 className="mb-4">Dashboard for: {storeData.storeName}</h2>

            
            <Row className="mb-4">
                <Col md={6} lg={4}>
                    <Card bg="success" text="white" className="shadow-lg text-center">
                        <Card.Body>
                            <FaStar size={40} className="mb-2" />
                            <Card.Title className="h5">Average Store Rating</Card.Title>
                            <Card.Text className="display-4 fw-bold">
                                {displayRating}
                            </Card.Text>
                            <Card.Text>out of 5 Stars</Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            
            <Card className="shadow-lg">
                <Card.Header as="h5" className="d-flex align-items-center">
                    <FaUser className="me-2" /> User Rating Submissions 
                    <Badge pill bg="secondary" className="ms-2">
                        Total: {ratingUsers.length}
                    </Badge>
                </Card.Header>
                <Card.Body>
                    {ratingUsers.length > 0 ? (
                        <Table striped bordered hover responsive size="sm">
                            <thead>
                                <tr>
                                    <th onClick={() => handleRatingSort('userName')} style={{ cursor: 'pointer' }}>
                                        User Name {renderSortIcon('userName')}
                                    </th>
                                    <th>User Email</th>
                                    <th onClick={() => handleRatingSort('ratingValue')} style={{ cursor: 'pointer' }}>
                                        Rating Given {renderSortIcon('ratingValue')}
                                    </th>
                                    <th onClick={() => handleRatingSort('submittedAt')} style={{ cursor: 'pointer' }}>
                                        Date Submitted {renderSortIcon('submittedAt')}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {ratingUsers.map((rating) => (
                                    <tr key={rating.id}>
                                        <td>{rating.userName}</td>
                                        <td>{rating.userEmail}</td>
                                        <td>
                                            <Badge bg="warning" text="dark">
                                                {rating.ratingValue} <FaStar size={10} />
                                            </Badge>
                                        </td>
                                        <td>{new Date(rating.submittedAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    ) : (
                        <Alert variant="info">
                            No normal users have submitted ratings for your store yet.
                        </Alert>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default OwnerDashboard;