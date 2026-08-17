"use client";

import React from "react";
import { Container, Row, Col } from "reactstrap";

const ShippingPolicy = () => {
  return (
    <section className="bg-white py-4 py-md-5">
      <Container>
        <Row className="justify-content-center">
          <Col xs="12" md="11" lg="10" xl="9">

            <h4 className="text-left fw-semibold mb-4">
              Shipping Policy
            </h4>

            <small className="d-block text-dark lh-base mb-3">
              DMPA Ayurveda Private Limited ("Company", "we", "our",
              "us") is committed to providing a smooth, reliable and
              convenient delivery experience to our customers. This
              Shipping Policy explains how orders placed through our
              website and other authorized platforms are processed,
              shipped and delivered.
            </small>

            <small className="d-block text-dark lh-base mb-3">
              By placing an order with us, you acknowledge and agree to
              the shipping terms described in this Policy. Delivery
              timelines and shipping charges may vary depending on the
              destination, product availability, order value and the
              shipping method selected.
            </small>

            <ol className="ps-4 mb-0">

              {/* 01 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Order Processing.</strong> Once your order is
                  successfully placed and payment is confirmed, we
                  begin processing your order. Orders are generally
                  processed within the estimated processing period
                  communicated at the time of purchase.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Orders may require additional processing time during
                  weekends, public holidays, promotional periods or
                  periods of unusually high order volume.
                </small>
              </li>

              {/* 02 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Shipping and Delivery Areas.</strong> We
                  currently offer delivery to serviceable locations
                  within India through our authorized delivery and
                  logistics partners.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Delivery availability may depend on the serviceability
                  of the delivery PIN code. Certain remote or restricted
                  locations may have limited delivery options.
                </small>
              </li>

              {/* 03 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Estimated Delivery Time.</strong> Orders are
                  generally delivered within the estimated delivery
                  period displayed on the Platform at the time of
                  purchase.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  As a general estimate, deliveries may take
                  approximately 3–7 business days after dispatch,
                  depending on the destination and courier service.
                  Remote locations may require additional time.
                </small>
              </li>

              {/* 04 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Shipping Charges.</strong> Applicable shipping
                  charges, if any, will be displayed during checkout
                  before you complete your purchase.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Shipping charges may vary depending on the order
                  value, destination, package weight, delivery service
                  and other applicable factors.
                </small>
              </li>

              {/* 05 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Free Shipping.</strong> From time to time, we
                  may offer free shipping on eligible orders based on
                  promotional offers, minimum order values or specific
                  products.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  The applicable free-shipping conditions will be
                  displayed on the Platform or during checkout.
                </small>
              </li>

              {/* 06 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Order Tracking.</strong> Once your order has
                  been dispatched, you may receive shipping and tracking
                  information through your registered email address,
                  mobile number or other communication channel provided
                  by you.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Tracking information may take some time to become
                  available after the shipment has been handed over to
                  the delivery partner.
                </small>
              </li>

              {/* 07 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Delivery Attempts.</strong> Our delivery
                  partners may make multiple attempts to deliver your
                  order to the address provided at the time of purchase.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Customers are requested to provide a complete and
                  accurate delivery address, including the correct PIN
                  code, contact number and any relevant landmark, to
                  avoid delays.
                </small>
              </li>

              {/* 08 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Incorrect or Incomplete Address.</strong> We
                  shall not be responsible for delays, failed deliveries
                  or additional shipping costs resulting from incorrect,
                  incomplete or outdated delivery information provided by
                  the customer.
                </small>
              </li>

              {/* 09 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Delayed Deliveries.</strong> While we make
                  reasonable efforts to deliver orders within the
                  estimated delivery period, delivery timelines are
                  estimates and are not guaranteed in all circumstances.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Delays may occur due to weather conditions, natural
                  disasters, transportation disruptions, public
                  holidays, courier issues, government restrictions,
                  incorrect address information or other circumstances
                  beyond our reasonable control.
                </small>
              </li>

              {/* 10 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Damaged Packages.</strong> Customers are
                  requested to inspect the package at the time of
                  delivery where reasonably possible. If the package
                  appears visibly damaged, tampered with or opened,
                  please contact our customer support team as soon as
                  possible.
                </small>
              </li>

              {/* 11 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Missing or Incorrect Items.</strong> If you
                  receive an incorrect product, missing item or other
                  order-related issue, please contact us within the
                  applicable period specified in our Return and Refund
                  Policy.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  We may request photographs, order information,
                  packaging details or other information necessary to
                  investigate and resolve the issue.
                </small>
              </li>

              {/* 12 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Return Shipping.</strong> Return shipping
                  arrangements and applicable charges shall be governed
                  by our Return and Refund Policy. Customers should
                  review that policy before initiating a return.
                </small>
              </li>

              {/* 13 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Failed Delivery and Return to Origin.</strong>
                  If an order cannot be delivered after the applicable
                  delivery attempts due to reasons including an
                  incorrect address, customer unavailability, refusal to
                  accept the shipment or other circumstances, the order
                  may be returned to our facility.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Any applicable re-shipping, return or additional
                  delivery charges may be communicated to the customer
                  before a replacement shipment is arranged.
                </small>
              </li>

              {/* 14 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Cash on Delivery.</strong> Where Cash on
                  Delivery ("COD") is available, customers may be
                  required to pay the applicable order amount directly
                  to the delivery partner at the time of delivery.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  COD availability may depend on the delivery PIN code,
                  order value, product category and other applicable
                  conditions.
                </small>
              </li>

              {/* 15 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>International Shipping.</strong> Unless
                  specifically stated on the Platform, we currently do
                  not offer international shipping. Any international
                  delivery service introduced in the future will be
                  subject to separate shipping charges, delivery
                  timelines, customs requirements and applicable taxes
                  and duties.
                </small>
              </li>

              {/* 16 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Order Cancellation.</strong> Orders may be
                  cancelled only in accordance with our applicable
                  cancellation policy and subject to the order status.
                  Once an order has been dispatched, cancellation may
                  not be possible.
                </small>
              </li>

              {/* 17 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Shipping Partner.</strong> Orders may be
                  delivered through one or more third-party courier,
                  logistics or delivery partners selected by the
                  Company.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Delivery tracking, estimated delivery dates and
                  delivery attempts may therefore be subject to the
                  operational procedures of the applicable logistics
                  partner.
                </small>
              </li>

              {/* 18 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Force Majeure.</strong> We shall not be
                  responsible for delays or failure to deliver caused by
                  events beyond our reasonable control, including natural
                  disasters, pandemics, strikes, transportation
                  disruptions, government restrictions or other
                  unforeseen circumstances.
                </small>
              </li>

              {/* 19 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Changes to This Shipping Policy.</strong> We
                  may update or modify this Shipping Policy from time to
                  time to reflect changes in our shipping operations,
                  delivery partners, services or applicable requirements.
                </small>

                <small className="d-block text-dark lh-base mt-2">
                  Any revised version will be published on this page
                  with the updated effective date.
                </small>
              </li>

              {/* 20 */}
              <li className="ps-2 mb-3">
                <small className="d-block text-dark lh-base">
                  <strong>Contact Us.</strong> If you have any questions
                  regarding your order, shipment, delivery status or
                  this Shipping Policy, please contact our customer
                  support team through the contact details provided on
                  our website.
                </small>
              </li>

            </ol>

            <div className="border-top mt-4 pt-3">
              <small className="text-muted">
                Last updated: August 2026
              </small>
            </div>

          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ShippingPolicy;