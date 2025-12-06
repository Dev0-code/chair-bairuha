import React from 'react';
import { Button, Container, Row, Col } from 'react-bootstrap';
import { FaHome, FaSignOutAlt, FaClipboardList, FaIdCard, FaUserPlus, FaExchangeAlt, FaThList, FaChartLine, FaCog } from 'react-icons/fa';
import './style.css'
const DashboardPage = () => {
  const handleButtonClick = (action) => {
    if (action === 'Transfer') {
      window.location.href = '/transfer'; 
    } else {
      alert(`You clicked on ${action}`);
    }
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Demo QR</h2>
      <Row className="g-3">
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Home')}>
            <FaHome className="me-2" style={{fontSize:"40px"}}/>
            Home
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Logout')}>
            <FaSignOutAlt className="me-2" style={{fontSize:"40px"}}/>
            Logout
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Audit')}>
            <FaClipboardList className="me-2" style={{fontSize:"40px"}}/>
            Audit
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Identify')}>
            <FaIdCard className="me-2" style={{fontSize:"40px"}}/>
            Identify
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Registration')}>
            <FaUserPlus className="me-2" style={{fontSize:"40px"}}/>
            Registration
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Transfer')}>
            <FaExchangeAlt className="me-2" style={{fontSize:"40px"}}/>
            Transfer
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Allocation')}>
            <FaThList className="me-2" style={{fontSize:"40px"}}/>
            Allocation
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Counter')}>
            <FaChartLine className="me-2" style={{fontSize:"40px"}}/>
            Counter
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Reports')}>
            <FaChartLine className="me-2" style={{fontSize:"40px"}}/>
            Reports
          </Button>
        </Col>
        <Col xs={6} sm={4} md={3}>
          <Button className="w-100 square-button" onClick={() => handleButtonClick('Setting')}>
            <FaCog className="me-2" style={{fontSize:"40px"}}/>
            Setting
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;
