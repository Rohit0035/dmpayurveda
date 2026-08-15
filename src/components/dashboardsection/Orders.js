"use client";

import {
    Badge,
    Card,
    CardBody,
    Table,
} from "reactstrap";

import {
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaTruck,
    FaStar,
} from "react-icons/fa";

import pro1 from "@/assets/images/common/pro-1.jpg";

const Orders = () => {
    const orders = [
        {
            id: "#1001",
            date: "14 Aug 2026",
            status: "Delivered",
            payment: "Paid",
            paymentMethod: "Cash on Delivery",
            address: "Bhopal, Madhya Pradesh",
            phone: "+91 98765 43210",
            trackingId: "TRK1001001",
            total: 998,

            product: {
                name: "Ayurvedic Hair Growth Oil",
                category: "Oil",
                description:
                    "Helps nourish scalp & strengthen hair*",
                price: 499,
                mrp: 799,
                rating: 4.8,
                badge: "Bestseller",
                packText: "Pack of 1",
                topLabel: "2 Months Pack",
                quantity: 2,
                image: pro1,
                flavour: "Green Apple",
                flavourIcon: "🍏",
                pack: "Progress Pack",
            },
        },

        {
            id: "#1002",
            date: "12 Aug 2026",
            status: "In Progress",
            payment: "Paid",
            paymentMethod: "UPI",
            address: "Bhopal, Madhya Pradesh",
            phone: "+91 98765 43210",
            trackingId: "TRK1002002",
            total: 399,

            product: {
                name: "Ayurvedic Hair Growth Oil",
                category: "Oil",
                description:
                    "Helps nourish scalp & strengthen hair*",
                price: 499,
                mrp: 799,
                rating: 4.8,
                badge: "Bestseller",
                packText: "Pack of 1",
                topLabel: "2 Months Pack",
                quantity: 1,
                image: pro1,
                flavour: "Lemon",
                flavourIcon: "🍋",
                pack: "Starter Pack",
            },
        },

        {
            id: "#1003",
            date: "10 Aug 2026",
            status: "Shipped",
            payment: "Paid",
            paymentMethod: "Credit Card",
            address: "Indore, Madhya Pradesh",
            phone: "+91 98765 43210",
            trackingId: "TRK1003003",
            total: 898,

            product: {
                name: "Ayurvedic Hair Growth Oil",
                category: "Oil",
                description:
                    "Helps nourish scalp & strengthen hair*",
                price: 499,
                mrp: 799,
                rating: 4.8,
                badge: "Bestseller",
                packText: "Pack of 1",
                topLabel: "2 Months Pack",
                quantity: 2,
                image: pro1,
                flavour: "Apple",
                flavourIcon: "🍎",
                pack: "Result Pack",
            },
        },

        {
            id: "#1004",
            date: "08 Aug 2026",
            status: "Cancelled",
            payment: "Refunded",
            paymentMethod: "UPI",
            address: "Delhi, India",
            phone: "+91 98765 43210",
            trackingId: "TRK1004004",
            total: 499,

            product: {
                name: "Ayurvedic Hair Growth Oil",
                category: "Oil",
                description:
                    "Helps nourish scalp & strengthen hair*",
                price: 499,
                mrp: 799,
                rating: 4.8,
                badge: "Bestseller",
                packText: "Pack of 1",
                topLabel: "2 Months Pack",
                quantity: 1,
                image: pro1,
                flavour: "Mango",
                flavourIcon: "🥭",
                pack: "Starter Pack",
            },
        },
    ];

    const getStatus = (status) => {
        if (status === "Delivered") {
            return {
                color: "success",
                icon: <FaCheckCircle size={9} />,
            };
        }

        if (status === "In Progress") {
            return {
                color: "warning",
                icon: <FaClock size={9} />,
            };
        }

        if (status === "Shipped") {
            return {
                color: "info",
                icon: <FaTruck size={9} />,
            };
        }

        if (status === "Cancelled") {
            return {
                color: "danger",
                icon: <FaTimesCircle size={9} />,
            };
        }

        return {
            color: "secondary",
            icon: null,
        };
    };

    return (
        <>
            {/* Header */}
            <div className="mb-4">
                <small className="text-uppercase text-primary fw-semibold">
                    My Account
                </small>

                <h3 className="fw-bold mb-1 mt-1">
                    My Orders
                </h3>

                <small className="text-muted">
                    View and track all your orders.
                </small>
            </div>

            {/* Orders Table */}
            <Card className="border-0 shadow-sm">
                <CardBody className="p-0">

                    <Table
                        responsive
                        hover
                        className="align-middle mb-0"
                    >
                        <thead className="table-light">
                            <tr>
                                <th className="px-3 py-3">
                                    <small className="fw-bold">
                                        Order
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Product
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Quantity
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Price
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Status
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Payment
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Total
                                    </small>
                                </th>

                                <th className="py-3">
                                    <small className="fw-bold">
                                        Delivery
                                    </small>
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => {
                                const status = getStatus(
                                    order.status
                                );

                                const product =
                                    order.product;

                                const productTotal =
                                    product.price *
                                    product.quantity;

                                const mrpTotal =
                                    product.mrp *
                                    product.quantity;

                                return (
                                    <tr key={order.id}>

                                        {/* Order */}
                                        <td className="px-3">
                                            <div>
                                                <small className="fw-bold d-block">
                                                    {order.id}
                                                </small>

                                                <small className="text-muted d-block">
                                                    {order.date}
                                                </small>

                                                <small className="text-muted d-block">
                                                    {
                                                        order.trackingId
                                                    }
                                                </small>
                                            </div>
                                        </td>

                                        {/* Product */}
                                        <td>
                                            <div className="d-flex align-items-center gap-2">

                                                <div
                                                    className="bg-light rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                    style={{
                                                        width: "55px",
                                                        height: "55px",
                                                    }}
                                                >
                                                    <img
                                                        src={
                                                            product.image
                                                        }
                                                        alt={
                                                            product.name
                                                        }
                                                        width="50"
                                                        height="50"
                                                        className="img-fluid rounded-3"
                                                    />
                                                </div>

                                                <div>
                                                    <small className="text-primary fw-semibold d-block">
                                                        {
                                                            product.category
                                                        }
                                                    </small>

                                                    <small className="fw-bold d-block">
                                                        {
                                                            product.name
                                                        }
                                                    </small>

                                                    <small className="text-muted d-block">
                                                        {
                                                            product.description
                                                        }
                                                    </small>

                                                    <div className="d-flex flex-wrap align-items-center gap-1 mt-1">

                                                        <Badge
                                                            color="light"
                                                            className="text-dark border"
                                                        >
                                                            <small>
                                                                {
                                                                    product.badge
                                                                }
                                                            </small>
                                                        </Badge>

                                                        <Badge
                                                            color="light"
                                                            className="text-dark border"
                                                        >
                                                            <small>
                                                                {
                                                                    product.flavourIcon
                                                                }{" "}
                                                                {
                                                                    product.flavour
                                                                }
                                                            </small>
                                                        </Badge>

                                                        <Badge
                                                            color="light"
                                                            className="text-dark border"
                                                        >
                                                            <small>
                                                                {
                                                                    product.pack
                                                                }
                                                            </small>
                                                        </Badge>

                                                        <small className="text-warning">
                                                            <FaStar
                                                                size={8}
                                                                className="me-1"
                                                            />

                                                            {
                                                                product.rating
                                                            }
                                                        </small>

                                                    </div>
                                                </div>

                                            </div>
                                        </td>

                                        {/* Quantity */}
                                        <td>
                                            <small className="fw-semibold">
                                                {product.quantity}
                                            </small>

                                            <small className="text-muted d-block">
                                                {
                                                    product.packText
                                                }
                                            </small>

                                            <small className="text-muted d-block">
                                                {
                                                    product.topLabel
                                                }
                                            </small>
                                        </td>

                                        {/* Price */}
                                        <td>
                                            <small className="fw-bold d-block">
                                                ₹
                                                {product.price.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </small>

                                            <small className="text-muted text-decoration-line-through d-block">
                                                ₹
                                                {product.mrp.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </small>

                                            <small className="text-success">
                                                Save ₹
                                                {(
                                                    product.mrp -
                                                    product.price
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}
                                            </small>

                                            <small className="text-muted d-block">
                                                ×{" "}
                                                {
                                                    product.quantity
                                                }
                                            </small>
                                        </td>

                                        {/* Status */}
                                        <td>
                                            <Badge
                                                color={
                                                    status.color
                                                }
                                                pill
                                                className="px-2 py-1"
                                            >
                                                <small>
                                                    {status.icon}
                                                    <span className="ms-1">
                                                        {
                                                            order.status
                                                        }
                                                    </span>
                                                </small>
                                            </Badge>
                                        </td>

                                        {/* Payment */}
                                        <td>
                                            <small className="text-success fw-semibold d-block">
                                                {order.payment}
                                            </small>

                                            <small className="text-muted d-block">
                                                {
                                                    order.paymentMethod
                                                }
                                            </small>
                                        </td>

                                        {/* Total */}
                                        <td>
                                            <small className="fw-bold">
                                                ₹
                                                {order.total.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </small>
                                        </td>

                                        {/* Delivery */}
                                        <td>
                                            <small className="text-muted d-block">
                                                <FaTruck
                                                    size={9}
                                                    className="me-1"
                                                />

                                                {order.status ===
                                                "Cancelled"
                                                    ? "Cancelled"
                                                    : order.status ===
                                                      "Delivered"
                                                    ? "Delivered"
                                                    : "In Transit"}
                                            </small>

                                            <small className="text-muted d-block">
                                                <small>
                                                    <span className="me-1">
                                                        📍
                                                    </span>

                                                    {
                                                        order.address
                                                    }
                                                </small>
                                            </small>

                                            <small className="text-muted d-block mt-1">
                                                {order.phone}
                                            </small>
                                        </td>

                                    </tr>
                                );
                            })}
                        </tbody>
                    </Table>

                </CardBody>
            </Card>
        </>
    );
};

export default Orders;