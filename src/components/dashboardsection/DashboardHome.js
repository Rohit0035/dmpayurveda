import {
    Badge,
    Card,
    CardBody,
    CardTitle,
    Col,
    Row,
    Table,
} from "reactstrap";
import {
    FaArrowUp,
    FaBoxOpen,
    FaCalendarAlt,
    FaCheckCircle,
    FaClock,
    FaHeart,
    FaMapMarkerAlt,
    FaShoppingBag,
    FaTruck,
    FaUser,
} from "react-icons/fa";

const DashboardHome = () => {
    return (
        <>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                    <small className="text-uppercase text-primary fw-semibold">
                        Overview
                    </small>

                    <h3 className="fw-bold mb-1 mt-1">
                        Welcome back, John!
                    </h3>

                    <small className="text-muted">
                        Here is what's happening with your account today.
                    </small>
                </div>

                <div className="d-flex align-items-center gap-2">
                    <div className="bg-light rounded-circle p-2">
                        <FaCalendarAlt className="text-primary" />
                    </div>

                    <div>
                        <small className="text-muted d-block">
                            Today
                        </small>

                        <small className="fw-semibold">
                            14 August 2026
                        </small>
                    </div>
                </div>
            </div>
            <Row className="g-3 mb-4">
                <Col sm="6" lg="6">
                    <Card className="border-0 shadow-sm h-100">
                        <CardBody>
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <small className="text-muted">
                                        Total Orders
                                    </small>

                                    <h3 className="fw-bold mt-2 mb-1">
                                        24
                                    </h3>

                                    <small className="text-success">
                                        <FaArrowUp size={10} className="me-1" />
                                        12% this month
                                    </small>
                                </div>

                                <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                                    <FaShoppingBag
                                        size={22}
                                        className="text-primary"
                                    />
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
                <Col sm="6" lg="6">
                    <Card className="border-0 shadow-sm h-100">
                        <CardBody>
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <small className="text-muted">
                                        Processing
                                    </small>
                                    <h3 className="fw-bold mt-2 mb-1">
                                        03
                                    </h3>
                                    <small className="text-warning">
                                        <FaClock size={10} className="me-1" />
                                        In progress
                                    </small>
                                </div>
                                <div className="bg-warning bg-opacity-10 rounded-3 p-3">
                                    <FaTruck
                                        size={22}
                                        className="text-warning"
                                    />
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
            <Row className="g-4">
               
                <Col xl="4">
                    <Card className="border-0 shadow-sm h-100">
                        <CardBody className="p-4">
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                                    <FaUser
                                        size={20}
                                        className="text-primary"
                                    />
                                </div>

                                <div>
                                    <small className="text-uppercase text-muted fw-semibold">
                                        Profile
                                    </small>

                                    <CardTitle
                                        tag="h6"
                                        className="fw-bold mb-0 mt-1"
                                    >
                                        Account Summary
                                    </CardTitle>
                                </div>
                            </div>

                            <div className="mb-3">
                                <small className="text-muted d-block mb-1">
                                    Full Name
                                </small>

                                <small className="fw-semibold">
                                    John Doe
                                </small>
                            </div>

                            <div className="mb-3">
                                <small className="text-muted d-block mb-1">
                                    Email Address
                                </small>

                                <small className="fw-semibold">
                                    john@example.com
                                </small>
                            </div>

                            <div className="mb-3">
                                <small className="text-muted d-block mb-1">
                                    Phone Number
                                </small>

                                <small className="fw-semibold">
                                    +91 9876543210
                                </small>
                            </div>

                            <div className="mb-3">
                                <small className="text-muted d-block mb-1">
                                    Default Address
                                </small>

                                <small className="fw-semibold d-flex align-items-start gap-2">
                                    <FaMapMarkerAlt
                                        className="text-primary mt-1"
                                        size={12}
                                    />

                                    Bhopal, Madhya Pradesh
                                </small>
                            </div>

                            <div className="border-top pt-3 mt-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <small className="text-muted">
                                        Account Status
                                    </small>

                                    <Badge
                                        color="success"
                                        pill
                                    >
                                        <small>
                                            <FaCheckCircle
                                                size={10}
                                                className="me-1"
                                            />
                                            Active
                                        </small>
                                    </Badge>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
                 <Col xl="8">
                    <Card className="border-0 shadow-sm h-100">
                        <CardBody className="p-0">
                            <div className="d-flex justify-content-between align-items-center p-4 border-bottom">
                                <div>
                                    <small className="text-uppercase text-muted fw-semibold">
                                        Activity
                                    </small>
                                    <h5 className="fw-bold mb-0 mt-1">
                                        Recent Orders
                                    </h5>
                                </div>
                            </div>
                            <div className="table-responsive">
                                <Table
                                    hover
                                    responsive
                                    className="align-middle mb-0"
                                >
                                    <thead className="table-light">
                                        <tr>
                                            <th className="px-4">
                                                <small>Order</small>
                                            </th>
                                            <th>
                                                <small>Date</small>
                                            </th>
                                            <th>
                                                <small>Items</small>
                                            </th>
                                            <th>
                                                <small>Total</small>
                                            </th>
                                            <th>
                                                <small>Status</small>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="px-4">
                                                <small className="fw-semibold">
                                                    #1001
                                                </small>
                                            </td>
                                            <td>
                                                <small className="text-muted">
                                                    14 Aug 2026
                                                </small>
                                            </td>
                                            <td>
                                                <small>
                                                    3 items
                                                </small>
                                            </td>
                                            <td>
                                                <small className="fw-semibold">
                                                    ₹2,500
                                                </small>
                                            </td>
                                            <td>
                                                <Badge
                                                    color="success"
                                                    pill
                                                >
                                                    <small>
                                                        Delivered
                                                    </small>
                                                </Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="px-4">
                                                <small className="fw-semibold">
                                                    #1002
                                                </small>
                                            </td>
                                            <td>
                                                <small className="text-muted">
                                                    12 Aug 2026
                                                </small>
                                            </td>
                                            <td>
                                                <small>
                                                    2 items
                                                </small>
                                            </td>
                                            <td>
                                                <small className="fw-semibold">
                                                    ₹1,800
                                                </small>
                                            </td>
                                            <td>
                                                <Badge
                                                    color="warning"
                                                    pill
                                                >
                                                    <small>
                                                        Processing
                                                    </small>
                                                </Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="px-4">
                                                <small className="fw-semibold">
                                                    #1003
                                                </small>
                                            </td>

                                            <td>
                                                <small className="text-muted">
                                                    10 Aug 2026
                                                </small>
                                            </td>
                                            <td>
                                                <small>
                                                    5 items
                                                </small>
                                            </td>
                                            <td>
                                                <small className="fw-semibold">
                                                    ₹3,200
                                                </small>
                                            </td>
                                            <td>
                                                <Badge
                                                    color="info"
                                                    pill
                                                >
                                                    <small>
                                                        Shipped
                                                    </small>
                                                </Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="px-4">
                                                <small className="fw-semibold">
                                                    #1004
                                                </small>
                                            </td>
                                            <td>
                                                <small className="text-muted">
                                                    08 Aug 2026
                                                </small>
                                            </td>
                                            <td>
                                                <small>
                                                    1 item
                                                </small>
                                            </td>
                                            <td>
                                                <small className="fw-semibold">
                                                    ₹900
                                                </small>
                                            </td>
                                            <td>
                                                <Badge
                                                    color="danger"
                                                    pill
                                                >
                                                    <small>
                                                        Cancelled
                                                    </small>
                                                </Badge>
                                            </td>
                                        </tr>
                                    </tbody>
                                </Table>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default DashboardHome;