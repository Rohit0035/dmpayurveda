"use client";

import { useState } from "react";
import {
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Collapse,
  Table,
} from "reactstrap";
import {
  FaPlus,
  FaMinus,
  FaRegQuestionCircle,
} from "react-icons/fa";

const ProductInfo = () => {
  const [activeTab, setActiveTab] = useState("faq");
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Is ACV Moringa effective for craving control?",
      answer:
        "Oziva ACV Moringa packs the power of ACV, Moringa and Cinnamon—3 plant-based ingredients—to accelerate craving control. This 3-in-1 formulation helps your body control cravings, which in turn aids in weight management. This process results in enhanced metabolism, improved energy levels and long-term craving control.",
    },
    {
      question: "What are the benefits of Moringa?",
      answer:
        "Moringa is a nutrient-rich plant traditionally used in Ayurveda. It contains naturally occurring vitamins, minerals and antioxidants that can support overall wellness.",
    },
    {
      question: "What is different about ACV with Moringa?",
      answer:
        "The combination of Apple Cider Vinegar, Moringa and Cinnamon brings together three plant-based ingredients in one convenient formulation.",
    },
    {
      question: "How does ACV Moringa taste? Does it taste like vinegar?",
      answer:
        "The formulation is designed to have a pleasant taste while retaining the benefits of Apple Cider Vinegar, Moringa and Cinnamon.",
    },
    {
      question: "Does ACV Moringa cause acidity and bloating?",
      answer:
        "ACV products may not suit everyone. It is recommended to follow the suggested serving size and consume the product as directed.",
    },
    {
      question: "Is ACV Moringa suitable for all age groups?",
      answer:
        "It is recommended to check the product directions and consult a healthcare professional if you are unsure whether the product is suitable for your age group.",
    },
    {
      question: "Is ACV Moringa natural? Are there any additives?",
      answer:
        "The formulation uses plant-based ingredients including Apple Cider Vinegar, Moringa and Cinnamon.",
    },
    {
      question: "What is the best way to drink ACV Moringa?",
      answer:
        "Take the product according to the serving instructions mentioned on the packaging. Always follow the recommended dosage.",
    },
  ];

  return (
    <div className="container py-4">
      <Nav pills className="border-bottom mb-4 gap-2">
         <NavItem>
          <NavLink
            href="#"
            active={activeTab === "details"}
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("details");
            }}
            className={
              activeTab === "details"
                ? "bg-st text-dark"
                : "text-dark"
            }
          >
            Product Details
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            href="#"
            active={activeTab === "faq"}
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("faq");
            }}
            className={
              activeTab === "faq"
                ? "bg-st text-dark"
                : "text-dark"
            }
          >
            <FaRegQuestionCircle className="me-2" />
            FAQ
          </NavLink>
        </NavItem>

      </Nav>

      <TabContent activeTab={activeTab}>
        <TabPane tabId="faq">
          <div className="border-top">
            {faqs.map((item, index) => (
              <div key={index} className="border-bottom">
                <button
                  type="button"
                  className="btn w-100 text-start d-flex justify-content-between align-items-center py-3 px-0 border-0 shadow-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="small fw-normal">
                    {item.question}
                  </span>

                  <span
                    className="d-flex justify-content-center align-items-center rounded-circle bg-light text-secondary flex-shrink-0"
                    style={{
                      width: "22px",
                      height: "22px",
                    }}
                  >
                    {openFaq === index ? (
                      <FaMinus size={9} />
                    ) : (
                      <FaPlus size={9} />
                    )}
                  </span>
                </button>

                <Collapse isOpen={openFaq === index}>
                  <div className="pb-3 pe-5 text-secondary small lh-base">
                    {item.answer}
                  </div>
                </Collapse>
              </div>
            ))}
          </div>
        </TabPane>
        <TabPane tabId="details">
          <div className="border rounded overflow-hidden">
            <Table
              responsive
              bordered
              className="mb-0 small align-middle"
            >
              <tbody>
                <tr>
                  <th className="bg-light fw-normal" style={{ width: "18%" }}>
                    Net quantity
                  </th>
                  <td>8 x 15 Tablets (ACV Moringa)</td>
                </tr>

                <tr>
                  <th className="bg-light fw-normal">
                    Sold By
                  </th>
                  <td>
                    Zydus Wellness Pvt. Ltd. - 5, Darshan Singh Estate,
                    Caves Road, Jogeshwari East, Mumbai - 400060
                  </td>
                </tr>

                <tr>
                  <th className="bg-light fw-normal">
                    Manufactured By
                  </th>
                  <td>
                    Days Health & Beauty Herbal Products : Plot No- 25,
                    EPIP Phase-2 Thana Baddi-173205, Dist. Solan,
                    Himachal Pradesh, India
                  </td>
                </tr>

                <tr>
                  <th className="bg-light fw-normal">
                    Expiry Date
                  </th>
                  <td>February 2028 (ACV Moringa)</td>
                </tr>

                <tr>
                  <th className="bg-light fw-normal">
                    Country Of Origin
                  </th>
                  <td>INDIA</td>
                </tr>
              </tbody>
            </Table>
          </div>
        </TabPane>
      </TabContent>
    </div>
  );
};

export default ProductInfo;