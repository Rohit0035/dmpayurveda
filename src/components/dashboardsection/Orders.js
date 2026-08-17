"use client";

import React from "react";

import {
    Badge,
    Card,
    CardBody,
    Table,
    Button,
} from "reactstrap";

import {
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaTruck,
    FaStar,
    FaFileInvoice,
    FaDownload,
} from "react-icons/fa";

import jsPDF from "jspdf";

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

            customer: {
                name: "John Doe",
                email: "customer@example.com",
            },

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

            customer: {
                name: "John Doe",
                email: "customer@example.com",
            },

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

            customer: {
                name: "John Doe",
                email: "customer@example.com",
            },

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

            customer: {
                name: "John Doe",
                email: "customer@example.com",
            },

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


    const downloadInvoice = (order) => {
        const product = order.product;

        const quantity = product.quantity;

        const subtotal =
            product.price * quantity;

        const mrpTotal =
            product.mrp * quantity;

        const discount =
            mrpTotal - subtotal;

        const shipping = 0;

        const grandTotal =
            subtotal + shipping;

        const doc = new jsPDF();


        const green = [0, 95, 91];
        const lightGreen = [238, 249, 245];
        const dark = [35, 35, 35];
        const muted = [105, 105, 105];
        const light = [245, 247, 247];
        const white = [255, 255, 255];
        const border = [220, 225, 225];


        const pageWidth =
            doc.internal.pageSize.getWidth();


        doc.setFillColor(
            green[0],
            green[1],
            green[2]
        );

        doc.rect(
            0,
            0,
            pageWidth,
            42,
            "F"
        );

        doc.setTextColor(
            white[0],
            white[1],
            white[2]
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(22);

        doc.text(
            "DMPA AYURVEDA",
            18,
            18
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(9);

        doc.text(
            "Ancient Wisdom. Natural Healing.",
            18,
            26
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(16);

        doc.text(
            "INVOICE",
            pageWidth - 18,
            18,
            {
                align: "right",
            }
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(8);

        doc.text(
            "Original Customer Invoice",
            pageWidth - 18,
            26,
            {
                align: "right",
            }
        );


        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(10);

        doc.text(
            "Invoice Details",
            18,
            57
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(9);

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.text(
            `Invoice No: INV-${order.id.replace(
                "#",
                ""
            )}`,
            18,
            65
        );

        doc.text(
            `Order No: ${order.id}`,
            18,
            72
        );

        doc.text(
            `Order Date: ${order.date}`,
            18,
            79
        );

        doc.text(
            `Tracking ID: ${order.trackingId}`,
            18,
            86
        );


        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.setFontSize(10);

        doc.text(
            "Bill To",
            110,
            57
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(9);

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.text(
            order.customer?.name ||
                "Customer",
            110,
            65
        );

        doc.text(
            order.customer?.email ||
                "customer@example.com",
            110,
            72
        );

        doc.text(
            order.phone,
            110,
            79
        );

        doc.text(
            order.address,
            110,
            86
        );


        doc.setDrawColor(
            border[0],
            border[1],
            border[2]
        );

        doc.line(
            18,
            96,
            pageWidth - 18,
            96
        );


        doc.setFillColor(
            lightGreen[0],
            lightGreen[1],
            lightGreen[2]
        );

        doc.roundedRect(
            18,
            104,
            pageWidth - 36,
            13,
            2,
            2,
            "F"
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(8);

        doc.setTextColor(
            green[0],
            green[1],
            green[2]
        );

        doc.text(
            "PRODUCT",
            23,
            112
        );

        doc.text(
            "QTY",
            113,
            112
        );

        doc.text(
            "PRICE",
            133,
            112
        );

        doc.text(
            "DISCOUNT",
            157,
            112
        );

        doc.text(
            "TOTAL",
            187,
            112
        );


        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(9);

        doc.text(
            product.name,
            23,
            128
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.setFontSize(7);

        doc.text(
            `${product.category} • ${product.pack}`,
            23,
            135
        );

        doc.text(
            `${product.flavour}`,
            23,
            141
        );

        doc.setFontSize(9);

        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.text(
            String(quantity),
            115,
            132
        );

        doc.text(
            `₹${product.price.toLocaleString(
                "en-IN"
            )}`,
            133,
            132
        );

        doc.setTextColor(
            green[0],
            green[1],
            green[2]
        );

        doc.text(
            `₹${discount.toLocaleString(
                "en-IN"
            )}`,
            158,
            132
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.text(
            `₹${subtotal.toLocaleString(
                "en-IN"
            )}`,
            187,
            132
        );


        doc.setDrawColor(
            border[0],
            border[1],
            border[2]
        );

        doc.line(
            18,
            151,
            pageWidth - 18,
            151
        );


        const summaryX = 130;

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(9);

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.text(
            "MRP Total",
            summaryX,
            162
        );

        doc.text(
            `₹${mrpTotal.toLocaleString(
                "en-IN"
            )}`,
            pageWidth - 18,
            162,
            {
                align: "right",
            }
        );

        doc.text(
            "Discount",
            summaryX,
            170
        );

        doc.setTextColor(
            green[0],
            green[1],
            green[2]
        );

        doc.text(
            `- ₹${discount.toLocaleString(
                "en-IN"
            )}`,
            pageWidth - 18,
            170,
            {
                align: "right",
            }
        );

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.text(
            "Shipping",
            summaryX,
            178
        );

        doc.text(
            shipping === 0
                ? "FREE"
                : `₹${shipping}`,
            pageWidth - 18,
            178,
            {
                align: "right",
            }
        );


        doc.setFillColor(
            lightGreen[0],
            lightGreen[1],
            lightGreen[2]
        );

        doc.roundedRect(
            summaryX - 5,
            185,
            pageWidth - summaryX - 13,
            16,
            2,
            2,
            "F"
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(11);

        doc.setTextColor(
            green[0],
            green[1],
            green[2]
        );

        doc.text(
            "Grand Total",
            summaryX,
            196
        );

        doc.text(
            `₹${grandTotal.toLocaleString(
                "en-IN"
            )}`,
            pageWidth - 18,
            196,
            {
                align: "right",
            }
        );


        doc.setFillColor(
            light[0],
            light[1],
            light[2]
        );

        doc.roundedRect(
            18,
            185,
            100,
            35,
            2,
            2,
            "F"
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(9);

        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.text(
            "Payment Information",
            24,
            195
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(8);

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.text(
            `Status: ${order.payment}`,
            24,
            203
        );

        doc.text(
            `Method: ${order.paymentMethod}`,
            24,
            210
        );


        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(10);

        doc.setTextColor(
            dark[0],
            dark[1],
            dark[2]
        );

        doc.text(
            "Delivery Information",
            18,
            239
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(9);

        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        const deliveryStatus =
            order.status === "Cancelled"
                ? "Cancelled"
                : order.status ===
                  "Delivered"
                ? "Delivered"
                : "In Transit";

        doc.text(
            `Status: ${deliveryStatus}`,
            18,
            248
        );

        doc.text(
            `Tracking ID: ${order.trackingId}`,
            18,
            255
        );

        doc.text(
            `Delivery Address: ${order.address}`,
            18,
            262
        );


        doc.setFillColor(
            green[0],
            green[1],
            green[2]
        );

        doc.rect(
            0,
            275,
            pageWidth,
            22,
            "F"
        );

        doc.setTextColor(
            white[0],
            white[1],
            white[2]
        );

        doc.setFont(
            "helvetica",
            "bold"
        );

        doc.setFontSize(10);

        doc.text(
            "Thank you for choosing DMPA Ayurveda",
            pageWidth / 2,
            285,
            {
                align: "center",
            }
        );

        doc.setFont(
            "helvetica",
            "normal"
        );

        doc.setFontSize(7);

        doc.text(
            "Ancient Wisdom. Natural Healing. Holistic Wellness.",
            pageWidth / 2,
            291,
            {
                align: "center",
            }
        );


        doc.setTextColor(
            muted[0],
            muted[1],
            muted[2]
        );

        doc.setFontSize(7);

        doc.text(
            "This is a computer-generated invoice and does not require a signature.",
            pageWidth / 2,
            287,
            {
                align: "center",
            }
        );


        doc.save(
            `DMPA-Invoice-${order.id.replace(
                "#",
                ""
            )}.pdf`
        );
    };

    return (
        <>

            <div className="mb-4">
                <small className="text-uppercase text-success fw-semibold">
                    My Account
                </small>

                <h3 className="fw-bold mb-1 mt-1">
                    My Orders
                </h3>

                <small className="text-muted">
                    View and track all your orders.
                </small>
            </div>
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

                                <th className="py-3 text-center">
                                    <small className="fw-bold">
                                        Invoice
                                    </small>
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {orders.map((order) => {

                                const status =
                                    getStatus(
                                        order.status
                                    );

                                const product =
                                    order.product;

                                return (
                                    <tr
                                        key={
                                            order.id
                                        }
                                    >


                                        <td className="px-3">
                                            <div>

                                                <small className="fw-bold d-block">
                                                    {
                                                        order.id
                                                    }
                                                </small>

                                                <small className="text-muted d-block">
                                                    {
                                                        order.date
                                                    }
                                                </small>

                                                <small className="text-muted d-block">
                                                    {
                                                        order.trackingId
                                                    }
                                                </small>

                                            </div>
                                        </td>

                                        <td>

                                            <div className="d-flex align-items-center gap-2">

                                                <div
                                                    className="bg-light rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                    style={{
                                                        width:
                                                            "55px",
                                                        height:
                                                            "55px",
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

                                                    <small className="text-success fw-semibold d-block">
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


                                        <td>

                                            <small className="fw-semibold">
                                                {
                                                    product.quantity
                                                }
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

                                        <td>

                                            <Badge
                                                color={
                                                    status.color
                                                }
                                                pill
                                                className="px-2 py-1"
                                            >

                                                <small>

                                                    {
                                                        status.icon
                                                    }

                                                    <span className="ms-1">
                                                        {
                                                            order.status
                                                        }
                                                    </span>

                                                </small>

                                            </Badge>

                                        </td>


                                        <td>

                                            <small className="text-success fw-semibold d-block">
                                                {
                                                    order.payment
                                                }
                                            </small>

                                            <small className="text-muted d-block">
                                                {
                                                    order.paymentMethod
                                                }
                                            </small>

                                        </td>


                                        <td>

                                            <small className="fw-bold">
                                                ₹
                                                {order.total.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </small>

                                        </td>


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

                                                📍{" "}
                                                {
                                                    order.address
                                                }

                                            </small>

                                            <small className="text-muted d-block mt-1">
                                                {
                                                    order.phone
                                                }
                                            </small>

                                        </td>

                                        <td className="text-center">

                                            <Button
                                                color="success"
                                                outline
                                                size="sm"
                                                className="rounded-pill d-inline-flex align-items-center gap-1"
                                                onClick={() =>
                                                    downloadInvoice(
                                                        order
                                                    )
                                                }
                                                title="Download Invoice"
                                            >

                                                <FaDownload
                                                    size={10}
                                                />

                                                <small>
                                                    Invoice
                                                </small>

                                            </Button>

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