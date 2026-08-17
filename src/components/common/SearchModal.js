"use client";

import React, { useMemo, useState } from "react";
import {
    Modal,
    ModalBody,
    Input,
    Button,
    Row,
    Col,
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FaSearch,
    FaTimes,
    FaChevronDown,
} from "react-icons/fa";

import ProductCard from "@/components/common/ProductCard";
import products from "@/data/products";

const categories = [
    {
        id: "new",
        name: "New Launches",
        icon: "✦",
    },
    {
        id: "fitness",
        name: "Fitness",
        icon: "⚕",
    },
    {
        id: "weight",
        name: "Weight",
        icon: "⚖",
    },
    {
        id: "hair",
        name: "Hair Health",
        icon: "✦",
    },
    {
        id: "vitamin",
        name: "Vitamin Deficiency",
        icon: "♡",
    },
    {
        id: "skin",
        name: "Skin Health",
        icon: "♧",
    },
    {
        id: "pcos",
        name: "PCOS OR PCOD",
        icon: "◉",
    },
    {
        id: "wellness",
        name: "General Wellness",
        icon: "♨",
    },
];

const SearchModal = ({ isOpen, toggle }) => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] =
        useState("all");

    const [visibleCount, setVisibleCount] =
        useState(6);

    const filteredProducts = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return products.filter((product) => {
            const matchesSearch =
                !keyword ||
                product.name
                    ?.toLowerCase()
                    .includes(keyword) ||
                product.categoryName
                    ?.toLowerCase()
                    .includes(keyword) ||
                product.description
                    ?.toLowerCase()
                    .includes(keyword);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return (
                matchesSearch &&
                matchesCategory
            );
        });
    }, [search, selectedCategory]);

    const visibleProducts =
        filteredProducts.slice(
            0,
            visibleCount
        );

    const handleSearch = (e) => {
        setSearch(e.target.value);

        setVisibleCount(6);
    };

    const handleCategory = (category) => {
        setSelectedCategory(category);

        setVisibleCount(6);
    };

    const handleViewMore = () => {
        setVisibleCount(
            (prev) => prev + 6
        );
    };

    const handleClear = () => {
        setSearch("");
        setSelectedCategory("all");
        setVisibleCount(6);
    };

    /*
     * Close modal and reset search state.
     * Your existing functionality remains the same.
     */
    const handleClose = () => {
        handleClear();
        toggle();
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={handleClose}
            centered
            size="xl"
            scrollable
            contentClassName="border-0 rounded-4 overflow-hidden"
        >

            <div className="p-2 border-bottom bg-white">

                <div className="d-flex align-items-center gap-2">

                    <div className="position-relative flex-grow-1">

                        <FaSearch
                            className="position-absolute top-50 translate-middle-y text-muted"
                            style={{
                                left: "12px",
                                fontSize: "12px",
                                zIndex: 2,
                            }}
                        />

                        <Input
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search for products..."
                            className="bg-light border-0 shadow-none ps-5 pe-5"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() =>
                                    setSearch("")
                                }
                                className="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent text-muted px-3"
                                aria-label="Clear search"
                            >
                                <FaTimes size={11} />
                            </button>
                        )}

                    </div>
                    <Button
                        type="button"
                        color="light"
                        onClick={handleClose}
                        className="d-flex align-items-center justify-content-center border rounded-circle p-0 flex-shrink-0"
                        style={{
                            width: "36px",
                            height: "36px",
                        }}
                        aria-label="Close search"
                    >
                        <FaTimes size={14} />
                    </Button>

                </div>

            </div>

            <ModalBody className="p-2 p-md-3">

                <PerfectScrollbar>
                    <div className="mb-3">

                        <div className="d-flex justify-content-between align-items-center mb-2">

                            <h5 className="mb-0 fw-semibold">
                                Discover solutions for better health
                            </h5>

                            {(search ||
                                selectedCategory !==
                                "all") && (
                                    <button
                                        type="button"
                                        onClick={
                                            handleClear
                                        }
                                        className="border-0 bg-transparent text-success small btn btn-sm"
                                    >
                                        Clear
                                    </button>
                                )}

                        </div>

                        <div className="d-flex flex-wrap gap-1">

                            {categories.map(
                                (category) => {

                                    const active =
                                        selectedCategory ===
                                        category.id;

                                    return (
                                        <Button
                                            key={
                                                category.id
                                            }
                                            type="button"
                                            onClick={() =>
                                                handleCategory(
                                                    category.id
                                                )
                                            }
                                            color="light"
                                            className="rounded-pill border d-flex align-items-center gap-1"
                                            style={{
                                                fontSize:
                                                    "12px",
                                                padding:
                                                    "5px 10px",
                                                backgroundColor:
                                                    active
                                                        ? "#eef9f5"
                                                        : "#fff",
                                                borderColor:
                                                    active
                                                        ? "#005f5b"
                                                        : "#dee2e6",
                                                color:
                                                    active
                                                        ? "#005f5b"
                                                        : "#333",
                                            }}
                                        >
                                            <span>
                                                {
                                                    category.icon
                                                }
                                            </span>

                                            {
                                                category.name
                                            }
                                        </Button>
                                    );
                                }
                            )}

                        </div>

                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-2">

                        <h5 className="mb-0 fw-semibold">
                            {search
                                ? `Search results for "${search}"`
                                : "Explore our Best Sellers"}
                        </h5>

                        <span className="small text-muted">
                            {
                                filteredProducts.length
                            }{" "}
                            products
                        </span>

                    </div>

                    {visibleProducts.length > 0 ? (
                        <Row className="g-2">

                            {visibleProducts.map(
                                (product) => (
                                    <Col
                                        xs="6"
                                        md="3"
                                        key={
                                            product.id
                                        }
                                    >
                                        <ProductCard
                                            product={
                                                product
                                            }
                                        />
                                    </Col>
                                )
                            )}

                        </Row>
                    ) : (

                        <div className="text-center py-5">

                            <FaSearch
                                size={30}
                                className="text-muted mb-3"
                            />

                            <h6>
                                No products found
                            </h6>

                            <p className="small text-muted">
                                Try another search.
                            </p>

                            <Button
                                color="success"
                                outline
                                size="sm"
                                className="rounded-pill"
                                onClick={
                                    handleClear
                                }
                            >
                                Clear Search
                            </Button>

                        </div>
                    )}
                    {visibleCount <
                        filteredProducts.length && (
                            <div className="text-center mt-4 mb-2">

                                <Button
                                    color="light"
                                    className="border rounded-pill px-4 btn-sm"
                                    onClick={
                                        handleViewMore
                                    }
                                >
                                    View More

                                    <FaChevronDown
                                        size={9}
                                        className="ms-2"
                                    />
                                </Button>

                            </div>
                        )}

                </PerfectScrollbar>

            </ModalBody>

        </Modal>
    );
};

export default SearchModal;