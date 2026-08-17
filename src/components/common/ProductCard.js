import React, { useState } from "react";

import {
    Card,
    CardBody,
    Button,
    Badge,
    Row,
    Col,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
} from "reactstrap";

import {
    FaStar,
} from "react-icons/fa";

import {
    MdKeyboardArrowDown,
    MdKeyboardArrowUp,
} from "react-icons/md";
import Image from "next/image";
import Link from "next/link";


const ProductCard = ({ product }) => {

    const [open, setOpen] = useState(false);
    const [packOpen, setPackOpen] = useState(false);
    const [selectedFlavour, setSelectedFlavour] = useState(
        product.flavours?.[0]?.name || ""
    );
    const [selectedPack, setSelectedPack] = useState(
        product.packs?.[0] || ""
    );
    const handleFlavourSelect = (flavour) => {
        setSelectedFlavour(flavour.name);
    };
    const handlePackSelect = (pack) => {
        setSelectedPack(pack);
        setPackOpen(false);
    };
    const handleMainToggle = () => {
        setOpen((previous) => !previous);
        setPackOpen(false);
    };

    return (
        <Card
            className="border-0 shadow-sm h-100 rounded-3"
            style={{
                overflow: "visible",
                position: "relative",
                background: "#fff",
            }}
        >
            <div
                style={{
                    position: "relative",
                    height: "220px",
                    padding: "12px",
                }}
            >

                <div
                    className="text-white text-center small px-2 py-1 rounded btn-primary"
                    style={{
                        position: "absolute",
                        top: "8px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 2,
                        whiteSpace: "nowrap",
                    }}
                >
                    {product.topLabel}
                </div>
                <Link href="/product-detail">
                    <Image
                        src={product.image}
                        alt={product.name}
                        className="w-100 h-100"
                        style={{
                            objectFit: "cover",
                            marginTop: "10px",
                            height: "170px"
                        }}
                    />
                </Link>

            </div>
            <CardBody className="pt-0 px-3 pb-3">
                <div className="mb-2 mt-2">
                    <Badge
                        className="text-white rounded-3 small bg-st"
                    >
                        {product.badge}

                        &nbsp; | &nbsp;

                        {product.rating}

                        <FaStar
                            size={10}
                            className="ms-1"
                        />
                    </Badge>
                </div>
                <h6
                    className="mb-2 st-txt-o fw-bold"
                >
                    <Link href="/product-detail" className="text-dark">
                        {product.name}
                    </Link>
                </h6>
                <p
                    className="mb-3 small st-txt-o"
                >
                    {product.description}
                </p>
                <p
                    className="mb-4 small"
                >
                    {product.packText}
                </p>
                <div
                    className="d-flex justify-content-between align-items-center mb-3"
                >
                    <span className="small fw-bold ">
                        MRP: ₹
                        {product.mrp.toLocaleString("en-IN")}
                    </span>
                    <span
                        className="small"
                    >
                        Now{" "}
                        <strong
                            style={{
                                fontSize: "15px",
                            }}
                        >
                            ₹
                            {product.price.toLocaleString("en-IN")}
                        </strong>
                    </span>
                </div>
                <div
                    className="d-flex gap-1 position-relative"
                >

                    <Button
                        className="btn btn-primary px-2 py-2 w-75 fw-bold rounded-3 st-btn"
                    >
                        ADD TO CART
                    </Button>
                    <Button
                        onClick={handleMainToggle}
                        className="w-25"
                        style={{
                            background: "#fff",
                            border: "1px solid #222",
                            color: "#111",
                            borderRadius: "12px",
                            padding: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        {open ? (

                            <MdKeyboardArrowUp
                                size={25}
                            />

                        ) : (

                            <MdKeyboardArrowDown
                                size={25}
                            />

                        )}

                    </Button>

                    {open && (

                        <div
                            style={{
                                position: "absolute",
                                bottom: "48px",
                                left: 0,
                                right: 0,
                                zIndex: 1000,
                                background: "#fff",
                                borderRadius: "14px 14px 0 0",
                                padding: "15px 10px 10px",
                                boxShadow:
                                    "0 -5px 20px rgba(0,0,0,0.12)",
                            }}
                        >

                            <div className="mb-3">
                                <div
                                    className="mb-2"
                                    style={{
                                        fontSize: "13px",
                                        color: "#444",
                                        fontWeight: "500",
                                    }}
                                >
                                    Select Flavour
                                </div>
                                <Row className="g-2">
                                    {product.flavours?.map(
                                        (flavour) => {

                                            const isSelected =
                                                selectedFlavour ===
                                                flavour.name;


                                            return (

                                                <Col
                                                    xs="auto"
                                                    key={flavour.name}
                                                >

                                                    <Button
                                                        size="sm"
                                                        onClick={() =>
                                                            handleFlavourSelect(
                                                                flavour
                                                            )
                                                        }
                                                        style={{
                                                            background: "#fff",

                                                            color:
                                                                isSelected
                                                                    ? "#005957"
                                                                    : "#444",

                                                            border:
                                                                isSelected
                                                                    ? "1px solid #006b66"
                                                                    : "1px solid #ddd",

                                                            borderRadius: "7px",

                                                            fontSize: "12px",

                                                            padding:
                                                                "6px 9px",

                                                            fontWeight:
                                                                isSelected
                                                                    ? "600"
                                                                    : "400",
                                                        }}
                                                    >

                                                        <span
                                                            style={{
                                                                fontSize: "17px",
                                                            }}
                                                        >
                                                            {flavour.icon}
                                                        </span>

                                                        {" "}

                                                        {flavour.name}

                                                    </Button>

                                                </Col>

                                            );

                                        }
                                    )}

                                </Row>

                            </div>
                            <div>
                                <div
                                    className="mb-2"
                                    style={{
                                        fontSize: "13px",
                                        color: "#444",
                                        fontWeight: "500",
                                    }}
                                >
                                    Select Pack
                                </div>
                                <Dropdown
                                    isOpen={packOpen}
                                    toggle={() =>
                                        setPackOpen(
                                            (previous) =>
                                                !previous
                                        )
                                    }
                                    style={{
                                        width: "100%",
                                    }}
                                >
                                    <DropdownToggle
                                        color="white"
                                        className="w-100 text-start d-flex justify-content-between align-items-center"
                                        style={{
                                            border:
                                                "1px solid #006b66",

                                            color: "#555",

                                            background: "#fff",

                                            borderRadius: "7px",

                                            height: "42px",

                                            fontSize: "13px",

                                            boxShadow: "none",
                                        }}
                                    >

                                        <span>
                                            {selectedPack}
                                        </span>


                                        {packOpen ? (

                                            <MdKeyboardArrowUp
                                                size={20}
                                            />

                                        ) : (

                                            <MdKeyboardArrowDown
                                                size={20}
                                            />

                                        )}

                                    </DropdownToggle>
                                    <DropdownMenu
                                        className="w-100"
                                        style={{
                                            maxHeight: "105px",
                                            overflowY: "auto",
                                            borderRadius:
                                                "0 0 7px 7px",
                                            marginTop: "0",
                                            padding: "4px 0",
                                        }}
                                    >

                                        {product.packs?.map(
                                            (pack) => {

                                                const isSelected =
                                                    selectedPack ===
                                                    pack;


                                                return (

                                                    <DropdownItem
                                                        key={pack}
                                                        onClick={() =>
                                                            handlePackSelect(
                                                                pack
                                                            )
                                                        }
                                                        style={{
                                                            fontSize: "13px",

                                                            padding:
                                                                "7px 8px",

                                                            background:
                                                                isSelected
                                                                    ? "#f0f8f7"
                                                                    : "#fff",

                                                            color:
                                                                isSelected
                                                                    ? "#005957"
                                                                    : "#555",

                                                            fontWeight:
                                                                isSelected
                                                                    ? "600"
                                                                    : "400",
                                                        }}
                                                    >
                                                        {pack}

                                                    </DropdownItem>
                                                );
                                            }
                                        )}
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                            <div
                                className="d-flex justify-content-between mt-3 pt-3"
                                style={{
                                    borderTop:
                                        "1px solid #eee",
                                }}
                            >
                                <span
                                    style={{
                                        color: "#999",
                                        fontSize: "12px",
                                        textDecoration:
                                            "line-through",
                                    }}
                                >
                                    MRP: ₹
                                    {product.mrp.toLocaleString(
                                        "en-IN"
                                    )}
                                </span>
                                <span
                                    style={{
                                        color: "#444",
                                        fontSize: "13px",
                                    }}
                                >
                                    Now{" "}

                                    <strong
                                        style={{
                                            fontSize: "15px",
                                        }}
                                    >
                                        ₹
                                        {product.price.toLocaleString(
                                            "en-IN"
                                        )}
                                    </strong>

                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </CardBody>
        </Card>
    );
};


export default ProductCard;