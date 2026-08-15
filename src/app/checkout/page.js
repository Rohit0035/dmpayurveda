"use client";

import { useState } from "react";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge,
  Form,
  FormGroup,
  Label,
  Input,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Alert,
} from "reactstrap";

import {
  FaHome,
  FaBriefcase,
  FaMapMarkerAlt,
  FaEdit,
  FaTrashAlt,
  FaPlus,
  FaCheck,
  FaCreditCard,
  FaMoneyBillWave,
  FaChevronRight,
} from "react-icons/fa";

import products from "@/data/products";

const CheckoutPage = () => {
  const product = products.find((item) => item.id === 1);

  const [quantity] = useState(1);

  const [selectedAddress, setSelectedAddress] =
    useState(1);

  const [addressModal, setAddressModal] =
    useState(false);

  const [editingAddress, setEditingAddress] =
    useState(null);

  const [paymentMethod, setPaymentMethod] =
    useState("online");

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "Rahul Kumar",
      phone: "9876543210",
      email: "rahul@example.com",

      address:
        "House No. 25, ABC Building, MG Road",

      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",

      landmark: "Near Main Market",

      isDefault: true,
    },

    {
      id: 2,
      type: "Work",
      name: "Rahul Kumar",
      phone: "9876543210",
      email: "rahul@example.com",

      address:
        "Office No. 201, Business Park",

      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",

      landmark: "Near Metro Station",

      isDefault: false,
    },
  ]);

  const [form, setForm] = useState({
    type: "Home",
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  });

  if (!product) {
    return (
      <Container className="py-5">
        <Alert color="warning">
          Product not found.
        </Alert>
      </Container>
    );
  }

  const subtotal = product.price * quantity;

  const deliveryCharge = 0;

  const discount = 0;

  const total =
    subtotal + deliveryCharge - discount;


  // =====================================================
  // ADDRESS
  // =====================================================

  const openAddAddress = () => {
    setEditingAddress(null);

    setForm({
      type: "Home",
      name: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      landmark: "",
    });

    setAddressModal(true);
  };


  const openEditAddress = (address) => {
    setEditingAddress(address.id);

    setForm({
      type: address.type,
      name: address.name,
      phone: address.phone,
      email: address.email,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      landmark: address.landmark,
    });

    setAddressModal(true);
  };


  const closeAddressModal = () => {
    setAddressModal(false);
    setEditingAddress(null);
  };


  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const saveAddress = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.email ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all required fields.");
      return;
    }


    if (editingAddress) {

      setAddresses((prev) =>
        prev.map((item) =>
          item.id === editingAddress
            ? {
                ...item,
                ...form,
              }
            : item
        )
      );

    } else {

      const newAddress = {
        id: Date.now(),
        ...form,
        isDefault:
          addresses.length === 0,
      };

      setAddresses((prev) => [
        ...prev,
        newAddress,
      ]);

      setSelectedAddress(newAddress.id);
    }

    closeAddressModal();
  };


  const deleteAddress = (id) => {
    if (addresses.length === 1) {
      alert(
        "You must keep at least one address."
      );

      return;
    }

    const remaining = addresses.filter(
      (item) => item.id !== id
    );

    setAddresses(remaining);

    if (selectedAddress === id) {
      setSelectedAddress(
        remaining[0].id
      );
    }
  };


  const makeDefault = (id) => {
    setAddresses((prev) =>
      prev.map((item) => ({
        ...item,
        isDefault: item.id === id,
      }))
    );
  };


  // =====================================================
  // PLACE ORDER
  // =====================================================

  const placeOrder = () => {
    const address = addresses.find(
      (item) => item.id === selectedAddress
    );

    if (!address) {
      alert(
        "Please select a delivery address."
      );

      return;
    }

    console.log({
      product,
      quantity,
      address,
      paymentMethod,
      total,
    });

    alert("Order placed successfully!");
  };


  return (
    <Container className="py-4">

      {/* =====================================================
          CHECKOUT HEADER
      ===================================================== */}

      <Row className="mb-4">

        <Col>

          <h3 className="fw-semibold mb-1">
            Checkout
          </h3>

          <small className="text-secondary">
            Complete your order by selecting
            your delivery address and payment
            method.
          </small>

        </Col>

      </Row>


      <Row className="g-4">

        {/* =====================================================
            LEFT
        ===================================================== */}

        <Col lg="7">


          {/* =================================================
              DELIVERY ADDRESS
          ================================================= */}

          <Card className="mb-4">

            <CardBody>

              <div className="d-flex justify-content-between align-items-center mb-3">

                <div>

                  <h5 className="mb-1">
                    Delivery Address
                  </h5>

                  <small className="text-secondary">
                    Select where you want your
                    order delivered
                  </small>

                </div>


                <Button
                  color="success"
                  size="sm"
                  onClick={openAddAddress}
                >
                  <FaPlus className="me-1" />
                  ADD NEW ADDRESS
                </Button>

              </div>


              {/* ADDRESS LIST */}

              {addresses.map((address) => (

                <Card
                  key={address.id}
                  className={`mb-3 ${
                    selectedAddress ===
                    address.id
                      ? "border-success"
                      : ""
                  }`}
                >

                  <CardBody>

                    <div className="d-flex">

                      {/* RADIO */}

                      <div className="me-3">

                        <Input
                          type="radio"
                          name="deliveryAddress"
                          checked={
                            selectedAddress ===
                            address.id
                          }
                          onChange={() =>
                            setSelectedAddress(
                              address.id
                            )
                          }
                        />

                      </div>


                      {/* ADDRESS */}

                      <div className="flex-grow-1">

                        <div className="d-flex align-items-center flex-wrap gap-2 mb-2">

                          {address.type ===
                          "Home" ? (
                            <FaHome />
                          ) : (
                            <FaBriefcase />
                          )}

                          <strong>
                            {address.type}
                          </strong>


                          {address.isDefault && (

                            <Badge color="success">
                              DEFAULT
                            </Badge>

                          )}


                          {selectedAddress ===
                            address.id && (

                            <Badge color="primary">
                              <FaCheck
                                size={9}
                                className="me-1"
                              />
                              SELECTED
                            </Badge>

                          )}

                        </div>


                        <div className="fw-semibold">

                          {address.name}

                        </div>


                        <div className="small mt-1">

                          {address.phone}

                        </div>


                        <div className="small">

                          {address.email}

                        </div>


                        <div className="small text-secondary mt-2">

                          <FaMapMarkerAlt
                            className="me-1"
                          />

                          {address.address},{" "}
                          {address.city},{" "}
                          {address.state} -{" "}
                          {address.pincode}

                        </div>


                        {address.landmark && (

                          <div className="small text-secondary mt-1">

                            Landmark:{" "}
                            {address.landmark}

                          </div>

                        )}


                        {/* ACTION BUTTONS */}

                        <div className="mt-3 d-flex gap-3">

                          <Button
                            color="link"
                            size="sm"
                            className="p-0"
                            onClick={() =>
                              openEditAddress(
                                address
                              )
                            }
                          >

                            <FaEdit className="me-1" />

                            Edit

                          </Button>


                          {!address.isDefault && (

                            <Button
                              color="link"
                              size="sm"
                              className="p-0 text-success"
                              onClick={() =>
                                makeDefault(
                                  address.id
                                )
                              }
                            >
                              Make Default
                            </Button>

                          )}


                          {addresses.length >
                            1 && (

                            <Button
                              color="link"
                              size="sm"
                              className="p-0 text-danger"
                              onClick={() =>
                                deleteAddress(
                                  address.id
                                )
                              }
                            >

                              <FaTrashAlt className="me-1" />

                              Delete

                            </Button>

                          )}

                        </div>

                      </div>

                    </div>

                  </CardBody>

                </Card>

              ))}


              <Button
                color="light"
                className="w-100 border"
                onClick={openAddAddress}
              >

                <FaPlus className="me-2" />

                Add Another Address

              </Button>

            </CardBody>

          </Card>


          {/* =================================================
              CONTACT INFORMATION
          ================================================= */}

          <Card className="mb-4">

            <CardBody>

              <h5 className="mb-3">
                Contact Information
              </h5>

              <Row>

                <Col md="6">

                  <FormGroup>

                    <Label>
                      Email Address
                    </Label>

                    <Input
                      type="email"
                      placeholder="Enter email address"
                    />

                  </FormGroup>

                </Col>


                <Col md="6">

                  <FormGroup>

                    <Label>
                      Mobile Number
                    </Label>

                    <Input
                      type="tel"
                      placeholder="Enter mobile number"
                    />

                  </FormGroup>

                </Col>

              </Row>

            </CardBody>

          </Card>


          {/* =================================================
              PAYMENT
          ================================================= */}

          <Card className="mb-4">

            <CardBody>

              <h5 className="mb-3">
                Payment Method
              </h5>


              {/* ONLINE */}

              <Card
                className={`mb-3 ${
                  paymentMethod === "online"
                    ? "border-success"
                    : ""
                }`}
              >

                <CardBody>

                  <div className="d-flex align-items-center">

                    <Input
                      type="radio"
                      name="payment"
                      checked={
                        paymentMethod ===
                        "online"
                      }
                      onChange={() =>
                        setPaymentMethod(
                          "online"
                        )
                      }
                    />

                    <FaCreditCard
                      className="mx-3 text-primary"
                      size={22}
                    />

                    <div>

                      <strong>
                        Online Payment
                      </strong>

                      <div className="small text-secondary">
                        UPI, Credit Card,
                        Debit Card, Net Banking
                      </div>

                    </div>

                  </div>

                </CardBody>

              </Card>


              {/* COD */}

              <Card
                className={
                  paymentMethod === "cod"
                    ? "border-success"
                    : ""
                }
              >

                <CardBody>

                  <div className="d-flex align-items-center">

                    <Input
                      type="radio"
                      name="payment"
                      checked={
                        paymentMethod === "cod"
                      }
                      onChange={() =>
                        setPaymentMethod(
                          "cod"
                        )
                      }
                    />

                    <FaMoneyBillWave
                      className="mx-3 text-success"
                      size={22}
                    />

                    <div>

                      <strong>
                        Cash on Delivery
                      </strong>

                      <div className="small text-secondary">
                        Pay when your order
                        is delivered
                      </div>

                    </div>

                  </div>

                </CardBody>

              </Card>

            </CardBody>

          </Card>

        </Col>


        {/* =====================================================
            RIGHT ORDER SUMMARY
        ===================================================== */}

        <Col lg="5">

          <Card>

            <CardBody>

              <h5 className="mb-3">
                Order Summary
              </h5>


              {/* PRODUCT */}

              <div className="d-flex align-items-center">

                <img
                  src={
                    product.image?.src ||
                    product.image
                  }
                  alt={product.name}
                  width="85"
                  height="85"
                  className="me-3"
                  style={{
                    objectFit: "contain",
                  }}
                />


                <div className="flex-grow-1">

                  <div className="fw-semibold">
                    {product.name}
                  </div>

                  <small className="text-secondary">
                    {product.packText}
                  </small>

                  <div className="small mt-1">
                    Qty: {quantity}
                  </div>

                </div>


                <strong>
                  ₹{subtotal.toLocaleString()}
                </strong>

              </div>


              <hr />


              {/* PRICE */}

              <div className="d-flex justify-content-between mb-2">

                <span>
                  Total MRP
                </span>

                <span>
                  ₹{product.mrp.toLocaleString()}
                </span>

              </div>


              <div className="d-flex justify-content-between mb-2">

                <span>
                  Discount
                </span>

                <span className="text-success">
                  ₹{discount.toLocaleString()}
                </span>

              </div>


              <div className="d-flex justify-content-between mb-2">

                <span>
                  Delivery Charges
                </span>

                <span className="text-success">
                  FREE
                </span>

              </div>


              <hr />


              <div className="d-flex justify-content-between fs-5 fw-bold">

                <span>
                  Total
                </span>

                <span>
                  ₹{total.toLocaleString()}
                </span>

              </div>


              {/* PLACE ORDER */}

              <Button
                color="success"
                size="lg"
                className="w-100 mt-4"
                onClick={placeOrder}
              >

                PLACE ORDER

                <FaChevronRight
                  className="ms-2"
                />

              </Button>


              <div className="text-center mt-3 small text-secondary">

                <FaCheck className="text-success me-1" />

                Secure checkout

              </div>

            </CardBody>

          </Card>


          {/* SELECTED ADDRESS PREVIEW */}

          {selectedAddress && (

            <Card className="mt-3">

              <CardBody>

                <h6 className="mb-2">
                  Delivering To
                </h6>

                {(() => {

                  const address =
                    addresses.find(
                      (item) =>
                        item.id ===
                        selectedAddress
                    );

                  if (!address) {
                    return null;
                  }

                  return (

                    <div className="small">

                      <strong>
                        {address.name}
                      </strong>

                      <div>
                        {address.address}
                      </div>

                      <div>
                        {address.city},{" "}
                        {address.state} -{" "}
                        {address.pincode}
                      </div>

                      <div>
                        {address.phone}
                      </div>

                    </div>

                  );

                })()}

              </CardBody>

            </Card>

          )}

        </Col>

      </Row>


      {/* =====================================================
          ADD / EDIT ADDRESS MODAL
      ===================================================== */}

      <Modal
        isOpen={addressModal}
        toggle={closeAddressModal}
        size="lg"
        centered
      >

        <ModalHeader toggle={closeAddressModal}>

          {editingAddress
            ? "Edit Delivery Address"
            : "Add New Delivery Address"}

        </ModalHeader>


        <ModalBody>

          <Form>

            {/* ADDRESS TYPE */}

            <FormGroup>

              <Label className="fw-semibold">
                Address Type
              </Label>

              <div className="d-flex gap-2">

                <Button
                  type="button"
                  color={
                    form.type === "Home"
                      ? "success"
                      : "light"
                  }
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      type: "Home",
                    }))
                  }
                >

                  <FaHome className="me-1" />

                  Home

                </Button>


                <Button
                  type="button"
                  color={
                    form.type === "Work"
                      ? "success"
                      : "light"
                  }
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      type: "Work",
                    }))
                  }
                >

                  <FaBriefcase className="me-1" />

                  Work

                </Button>


                <Button
                  type="button"
                  color={
                    form.type === "Other"
                      ? "success"
                      : "light"
                  }
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      type: "Other",
                    }))
                  }
                >
                  Other
                </Button>

              </div>

            </FormGroup>


            {/* NAME + PHONE */}

            <Row>

              <Col md="6">

                <FormGroup>

                  <Label>
                    Full Name *
                  </Label>

                  <Input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                  />

                </FormGroup>

              </Col>


              <Col md="6">

                <FormGroup>

                  <Label>
                    Mobile Number *
                  </Label>

                  <Input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10 digit mobile number"
                    maxLength="10"
                  />

                </FormGroup>

              </Col>

            </Row>


            {/* EMAIL */}

            <FormGroup>

              <Label>
                Email Address *
              </Label>

              <Input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />

            </FormGroup>


            {/* ADDRESS */}

            <FormGroup>

              <Label>
                Flat / House No / Building *
              </Label>

              <Input
                type="textarea"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House number, building, street, area"
                rows="3"
              />

            </FormGroup>


            {/* CITY / STATE */}

            <Row>

              <Col md="4">

                <FormGroup>

                  <Label>
                    City *
                  </Label>

                  <Input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                  />

                </FormGroup>

              </Col>


              <Col md="4">

                <FormGroup>

                  <Label>
                    State *
                  </Label>

                  <Input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                  />

                </FormGroup>

              </Col>


              <Col md="4">

                <FormGroup>

                  <Label>
                    Pincode *
                  </Label>

                  <Input
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6 digit pincode"
                    maxLength="6"
                  />

                </FormGroup>

              </Col>

            </Row>


            {/* LANDMARK */}

            <FormGroup>

              <Label>
                Landmark
              </Label>

              <Input
                name="landmark"
                value={form.landmark}
                onChange={handleChange}
                placeholder="Nearby landmark (optional)"
              />

            </FormGroup>


            <Alert color="light" className="mb-0">

              <small className="text-secondary">
                * Required fields. Please make
                sure your address and mobile
                number are correct for delivery.
              </small>

            </Alert>

          </Form>

        </ModalBody>


        <ModalFooter>

          <Button
            color="secondary"
            onClick={closeAddressModal}
          >
            CANCEL
          </Button>

          <Button
            color="success"
            onClick={saveAddress}
          >

            {editingAddress
              ? "UPDATE ADDRESS"
              : "SAVE ADDRESS"}

          </Button>

        </ModalFooter>

      </Modal>

    </Container>
  );
};

export default CheckoutPage;
