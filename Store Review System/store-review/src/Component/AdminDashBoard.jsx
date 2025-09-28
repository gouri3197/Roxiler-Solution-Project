import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Form, InputGroup } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { FaSort, FaFilter, FaUsers, FaStore, FaStar } from 'react-icons/fa';

// ⚠️ ASSUMPTION: Placeholder Service Calls (You must create AdminService.js)
// Assume these functions handle API interactions (GET, POST, DELETE)
import { 
    getAdminDashboardSummary, 
    getAllUsers, 
    getAllStores, 
    deleteUser, 
    deleteStore 
} from '../Services/AdminService';

const AdminDashboard = () => {
    const navigate = useNavigate();

    // State for dashboard summary data
    const [dashboardData, setDashboardData] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0,
    });
    
    // States for listings
    const [userList, setUserList] = useState([]);
    const [storeList, setStoreList] = useState([]);
    const [loading, setLoading] = useState(true);

    // State for Filtering (Required by PDF: Name, Email, Address, Role)
    const [userFilter, setUserFilter] = useState({ name: '', email: '', address: '', role: '' });
    
    // State for Sorting (Required by PDF: All tables should support sorting for key fields)
    const [userSort, setUserSort] = useState({ field: 'name', direction: 'asc' });
    const [storeSort, setStoreSort] = useState({ field: 'name', direction: 'asc' });


    useEffect(() => {
        fetchDashboardData();
        fetchUsers();
        fetchStores();
    }, [userFilter, userSort, storeSort]); // Re-fetch on filter/sort change

    // --- Data Fetching Functions ---

    const fetchDashboardData = async () => {
        try {
            // API call to get the totals (Total number of users/stores/ratings) [cite: 19, 20, 21]
            const response = await getAdminDashboardSummary(); 
            setDashboardData(response.data); 
        } catch (error) {
            toast.error('Failed to fetch dashboard summary.');
        }
    };

    const fetchUsers = async () => {
        // NOTE: In a real app, filters/sorts would be passed to the API here
        try {
            const response = await getAllUsers(userFilter, userSort);
            // Users list must include Name, Email, Address, Role [cite: 31, 32]
            // If Store Owner, Rating should be displayed [cite: 35]
            setUserList(response.data); 
        } catch (error) {
            toast.error('Failed to fetch user listing.');
        } finally {
             setLoading(false);
        }
    };

    const fetchStores = async () => {
        // NOTE: In a real app, the store sort would be passed to the API here
        try {
            const response = await getAllStores(storeSort);
            // Store list must include Name, Email, Address, Rating [cite: 28, 29, 30]
            setStoreList(response.data); 
        } catch (error) {
            toast.error('Failed to fetch store listing.');
        }
    };

    // --- Handler Functions ---

    const handleAddUser = () => {
        // System Administrator can add new users (normal and admin users) [cite: 17, 22]
        navigate('/admin/add-user'); 
    };

    const handleAddStore = () => {
        // System Administrator can add new stores 
        navigate('/admin/add-store');
    };

    const handleUserFilterChange = (e) => {
        const { name, value } = e.target;
        setUserFilter(prev => ({ ...prev, [name]: value }));
    };

    const handleUserSort = (field) => {
        setUserSort(prev => ({
            field: field,
            direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
        }));
    };

    const handleStoreSort = (field) => {
        setStoreSort(prev => ({
            field: field,
            direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
        }));
    };
    
    // --- Render Logic ---

    const renderSortIcon = (currentField, sortState) => {
        if (sortState.field !== currentField) return <FaSort size={12} className="ms-1 text-muted" />;
        return sortState.direction === 'asc' 
            ? <span className="ms-1">▲</span> 
            : <span className="ms-1">▼</span>;
    };


    if (loading) {
        return <Container className="py-5 text-center">Loading Admin Data...</Container>;
    }

    return (
        <Container className="py-4">
            <h2 className="mb-4">System Administrator Dashboard</h2>

            {/* 1. Summary Cards  */}
            <Row className="mb-4">
                <Col md={4}>
                    <Card bg="primary" text="white" className="shadow-sm text-center">
                        <Card.Body>
                            <FaUsers size={30} className="mb-2" />
                            <Card.Title>Total Users</Card.Title>
                            <Card.Text className="h3">{dashboardData.totalUsers}</Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card bg="success" text="white" className="shadow-sm text-center">
                        <Card.Body>
                            <FaStore size={30} className="mb-2" />
                            <Card.Title>Total Stores</Card.Title>
                            <Card.Text className="h3">{dashboardData.totalStores}</Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card bg="info" text="white" className="shadow-sm text-center">
                        <Card.Body>
                            <FaStar size={30} className="mb-2" />
                            <Card.Title>Total Submitted Ratings</Card.Title>
                            <Card.Text className="h3">{dashboardData.totalRatings}</Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            
            {/* 2. Action Buttons  */}
            <Row className="mb-4">
                <Col>
                    <Button variant="success" onClick={handleAddStore} className="me-2">Add New Store</Button>
                    <Button variant="primary" onClick={handleAddUser}>Add New User</Button>
                </Col>
            </Row>

            {/* 3. User Listing and Filtering [cite: 31, 32, 33] */}
            <Card className="mb-5 shadow-sm">
                <Card.Header as="h5">Platform Users (Normal & Admin)</Card.Header>
                <Card.Body>
                    {/* User Filters [cite: 33] */}
                    <Form className="mb-3">
                        <Row>
                            <Col sm={3}>
                                <InputGroup size="sm">
                                    <InputGroup.Text><FaFilter size={12} /></InputGroup.Text>
                                    <Form.Control
                                        type="text"
                                        placeholder="Filter by Name"
                                        name="name"
                                        onChange={handleUserFilterChange}
                                    />
                                </InputGroup>
                            </Col>
                            <Col sm={3}>
                                <Form.Control
                                    type="text"
                                    size="sm"
                                    placeholder="Filter by Email"
                                    name="email"
                                    onChange={handleUserFilterChange}
                                />
                            </Col>
                             <Col sm={3}>
                                <Form.Control
                                    as="select"
                                    size="sm"
                                    name="role"
                                    onChange={handleUserFilterChange}
                                    defaultValue=""
                                >
                                    <option value="">Filter by Role</option>
                                    <option value="System Administrator">Admin</option>
                                    <option value="Store Owner">Store Owner</option>
                                    <option value="Normal User">Normal User</option>
                                </Form.Control>
                            </Col>
                            <Col sm={3}>
                                <Form.Control
                                    type="text"
                                    size="sm"
                                    placeholder="Filter by Address"
                                    name="address"
                                    onChange={handleUserFilterChange}
                                />
                            </Col>
                        </Row>
                    </Form>
                    
                    {/* User Table */}
                    <Table striped bordered hover responsive size="sm">
                        <thead>
                            <tr>
                                <th onClick={() => handleUserSort('name')} style={{ cursor: 'pointer' }}>
                                    Name {renderSortIcon('name', userSort)}
                                </th>
                                <th onClick={() => handleUserSort('email')} style={{ cursor: 'pointer' }}>
                                    Email {renderSortIcon('email', userSort)}
                                </th>
                                <th>Address</th>
                                <th onClick={() => handleUserSort('role')} style={{ cursor: 'pointer' }}>
                                    Role {renderSortIcon('role', userSort)}
                                </th>
                                <th>Store Rating (If Owner) [cite: 35]</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userList.map(user => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.address}</td>
                                    <td>
                                        <Badge bg={
                                            user.role === 'System Administrator' ? 'danger' : 
                                            user.role === 'Store Owner' ? 'warning' : 'secondary'
                                        }>{user.role}</Badge>
                                    </td>
                                    <td>
                                        {user.role === 'Store Owner' ? (
                                            <Badge bg="success">{user.storeRating || 'N/A'}</Badge>
                                        ) : 'N/A'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            {/* 4. Store Listing and Filtering [cite: 28, 29, 30, 33] */}
            <Card className="shadow-sm">
                <Card.Header as="h5">Registered Stores</Card.Header>
                <Card.Body>
                    {/* Store Filter (Only Name/Email/Address available in store list requirements) [cite: 33] */}
                    <Form className="mb-3">
                        <Row>
                            {/* ... Implement store-specific filters here similar to the user filter ... */}
                        </Row>
                    </Form>

                    {/* Store Table */}
                    <Table striped bordered hover responsive size="sm">
                        <thead>
                            <tr>
                                <th onClick={() => handleStoreSort('name')} style={{ cursor: 'pointer' }}>
                                    Name {renderSortIcon('name', storeSort)}
                                </th>
                                <th onClick={() => handleStoreSort('email')} style={{ cursor: 'pointer' }}>
                                    Email {renderSortIcon('email', storeSort)}
                                </th>
                                <th>Address</th>
                                <th onClick={() => handleStoreSort('rating')} style={{ cursor: 'pointer' }}>
                                    Rating (Avg) {renderSortIcon('rating', storeSort)} [cite: 30]
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {storeList.map(store => (
                                <tr key={store.id}>
                                    <td>{store.name}</td>
                                    <td>{store.email}</td>
                                    <td>{store.address}</td>
                                    <td>
                                        <Badge bg="warning" text="dark">{store.rating ? store.rating.toFixed(1) : 'N/A'}</Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AdminDashboard;