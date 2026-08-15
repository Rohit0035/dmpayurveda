"use client";

import {
    Button,
    Card,
    CardBody,
    Col,
    Form,
    FormGroup,
    Input,
    Label,
    Row,
} from "reactstrap";
import {
    FaCalendarAlt,
    FaEnvelope,
    FaLock,
    FaMapMarkerAlt,
    FaPhone,
    FaSave,
    FaUser,
} from "react-icons/fa";

const AccountDetails = () => {
    return (
        <>
            <section className="py-0">
                <h4>Account Detail</h4>
                <Form>
                    {/* Personal Information */}
                    <Card className="border-0 shadow-sm mb-4">
                        <CardBody className="p-4">
                            <div className="mb-4">
                                <h5 className="fw-bold mb-1">
                                    Personal Information
                                </h5>

                                <small className="text-muted">
                                    Update your basic personal information.
                                </small>
                            </div>

                            <Row className="g-3">
                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            First Name
                                        </Label>

                                        <Input
                                            type="text"
                                            placeholder="John"
                                            defaultValue="John"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Last Name
                                        </Label>

                                        <Input
                                            type="text"
                                            placeholder="Doe"
                                            defaultValue="Doe"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Date of Birth
                                        </Label>

                                        <div className="input-group">
                                            <span className="input-group-text bg-light">
                                                <FaCalendarAlt className="text-muted" />
                                            </span>

                                            <Input
                                                type="date"
                                                defaultValue="1998-05-15"
                                            />
                                        </div>
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Gender
                                        </Label>

                                        <Input type="select" defaultValue="male">
                                            <option value="">
                                                Select Gender
                                            </option>
                                            <option value="male">
                                                Male
                                            </option>
                                            <option value="female">
                                                Female
                                            </option>
                                            <option value="other">
                                                Other
                                            </option>
                                            <option value="prefer-not">
                                                Prefer not to say
                                            </option>
                                        </Input>
                                    </FormGroup>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>

                    {/* Contact Information */}
                    <Card className="border-0 shadow-sm mb-4">
                        <CardBody className="p-4">
                            <div className="mb-4">
                                <h5 className="fw-bold mb-1">
                                    Contact Information
                                </h5>

                                <small className="text-muted">
                                    Keep your contact details up to date.
                                </small>
                            </div>

                            <Row className="g-3">
                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Email Address
                                        </Label>

                                        <div className="input-group">
                                            <span className="input-group-text bg-light">
                                                <FaEnvelope className="text-muted" />
                                            </span>

                                            <Input
                                                type="email"
                                                placeholder="john@example.com"
                                                defaultValue="john@example.com"
                                            />
                                        </div>

                                        <small className="text-muted">
                                            This email will be used for account notifications.
                                        </small>
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Phone Number
                                        </Label>

                                        <div className="input-group">
                                            <span className="input-group-text bg-light">
                                                <FaPhone className="text-muted" />
                                            </span>

                                            <Input
                                                type="tel"
                                                placeholder="+91 1231231231"
                                                defaultValue="+91 1231231231"
                                            />
                                        </div>
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Company
                                        </Label>

                                        <Input
                                            type="text"
                                            placeholder="Company name"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Alternate Phone
                                        </Label>

                                        <Input
                                            type="tel"
                                            placeholder="Alternate phone number"
                                        />
                                    </FormGroup>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>

                    {/* Address */}
                    <Card className="border-0 shadow-sm mb-4">
                        <CardBody className="p-4">
                            <div className="d-flex align-items-center gap-2 mb-4">
                                <div>
                                    <h5 className="fw-bold mb-1">
                                        Address Information
                                    </h5>

                                    <small className="text-muted">
                                        Your default billing and contact address.
                                    </small>
                                </div>
                            </div>

                            <Row className="g-3">
                                <Col md="12">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Address
                                        </Label>

                                        <Input
                                            type="textarea"
                                            rows="3"
                                            placeholder="Enter your full address"
                                            defaultValue="123 Main Street"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Country
                                        </Label>

                                        <Input type="select" defaultValue="india">
                                            <option value="">
                                                Select Country
                                            </option>
                                            <option value="india">
                                                India
                                            </option>
                                            <option value="usa">
                                                United States
                                            </option>
                                            <option value="uk">
                                                United Kingdom
                                            </option>
                                            <option value="canada">
                                                Canada
                                            </option>
                                        </Input>
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            State
                                        </Label>

                                        <Input
                                            type="text"
                                            placeholder="Madhya Pradesh"
                                            defaultValue="Madhya Pradesh"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            City
                                        </Label>

                                        <Input
                                            type="text"
                                            placeholder="Bhopal"
                                            defaultValue="Bhopal"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="6">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Postal Code
                                        </Label>

                                        <Input
                                            type="text"
                                            placeholder="462001"
                                            defaultValue="462001"
                                        />
                                    </FormGroup>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>

                    {/* Password */}
                    <Card className="border-0 shadow-sm mb-4">
                        <CardBody className="p-4">
                            <div className="d-flex align-items-center gap-2 mb-4">
                                <div>
                                    <h5 className="fw-bold mb-1">
                                        Security
                                    </h5>

                                    <small className="text-muted">
                                        Update your password to keep your account secure.
                                    </small>
                                </div>
                            </div>

                            <Row className="g-3">
                                <Col md="4">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Current Password
                                        </Label>

                                        <Input
                                            type="password"
                                            placeholder="Current password"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="4">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            New Password
                                        </Label>

                                        <Input
                                            type="password"
                                            placeholder="New password"
                                        />
                                    </FormGroup>
                                </Col>

                                <Col md="4">
                                    <FormGroup>
                                        <Label className="small fw-semibold">
                                            Confirm Password
                                        </Label>

                                        <Input
                                            type="password"
                                            placeholder="Confirm password"
                                        />
                                    </FormGroup>
                                </Col>
                            </Row>

                            <small className="text-muted">
                                Use at least 8 characters with a combination of
                                letters, numbers, and symbols.
                            </small>
                        </CardBody>
                    </Card>

                    {/* Actions */}
                    <div className="d-flex flex-column flex-sm-row justify-content-end gap-2">
                        <Button
                            color="light"
                            className="border"
                            type="button"
                        >
                            Cancel
                        </Button>

                        <Button color="primary" type="submit">
                            <FaSave className="me-2" />
                            Save Changes
                        </Button>
                    </div>
                </Form>
            </section>

        </>
    );
};

export default AccountDetails;