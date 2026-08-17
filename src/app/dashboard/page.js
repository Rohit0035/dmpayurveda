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
    Button,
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
import { FaArrowLeft } from "react-icons/fa6";
import Link from "next/link";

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
                                        <Button href="/" className="btn btn-light text-start ">
                                            <FaArrowLeft className="me-2" />
                                            Logout
                                        </Button>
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