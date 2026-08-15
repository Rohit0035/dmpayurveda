"use client";

import { useState } from "react";
import {
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
    Row,
    Col,
    Card,
    CardBody,
    Container,
} from "reactstrap";
import {
    FaTachometerAlt,
    FaUser,
    FaShoppingBag,
    FaHeart,
    FaMapMarkerAlt,
} from "react-icons/fa";
import AccountDetails from "@/components/dashboardsection/AccountDetails";
import Orders from "@/components/dashboardsection/Orders";
import DashboardHome from "@/components/dashboardsection/DashboardHome";

// import Wishlist from "./Wishlist";
// import Addresses from "./Addresses";

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState("1");

    const toggleTab = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };

    return (
        <>
            <section className="py-5 bg-light">
                <Container>
                    <Row>
                        <Col md="3">
                            <Card className="border-0">
                                <CardBody>
                                    <Nav pills vertical>
                                        <NavItem>
                                            <NavLink
                                                className="navlinkst"
                                                href="#"
                                                active={activeTab === "1"}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleTab("1");
                                                }}
                                            >
                                                <FaTachometerAlt className="me-2" />
                                                Dashboard
                                            </NavLink>
                                        </NavItem>

                                        <NavItem>
                                            <NavLink
                                                className="navlinkst"
                                                href="#"
                                                active={activeTab === "2"}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleTab("2");
                                                }}
                                            >
                                                <FaUser className="me-2" />
                                                Account Details
                                            </NavLink>
                                        </NavItem>

                                        <NavItem>
                                            <NavLink
                                                className="navlinkst"
                                                href="#"
                                                active={activeTab === "3"}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleTab("3");
                                                }}
                                            >
                                                <FaShoppingBag className="me-2" />
                                                Orders
                                            </NavLink>
                                        </NavItem>

                                        {/* <NavItem>
                                            <NavLink
                                                href="#"
                                                active={activeTab === "4"}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleTab("4");
                                                }}
                                            >
                                                <FaHeart className="me-2" />
                                                Wishlist
                                            </NavLink>
                                        </NavItem> */}

                                        {/* <NavItem>
                                            <NavLink
                                                href="#"
                                                active={activeTab === "5"}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleTab("5");
                                                }}
                                            >
                                                <FaMapMarkerAlt className="me-2" />
                                                Addresses
                                            </NavLink>
                                        </NavItem> */}
                                    </Nav>
                                </CardBody>
                            </Card>

                        </Col>

                        <Col md="9">
                            <Card className="border-0">
                                <CardBody>
                                    <TabContent activeTab={activeTab}>
                                        <TabPane tabId="1">
                                            <DashboardHome />
                                        </TabPane>

                                        <TabPane tabId="2">
                                            <AccountDetails />
                                        </TabPane>

                                        <TabPane tabId="3">
                                            <Orders />
                                        </TabPane>

                                        <TabPane tabId="4">
                                            {/* <Wishlist /> */}
                                        </TabPane>

                                        <TabPane tabId="5">
                                            {/* <Addresses /> */}
                                        </TabPane>
                                    </TabContent>
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>

    );
};

export default Dashboard;