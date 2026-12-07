export type CaseStudyType = {
  slug: string;
  fullTitle: string;
  seoTitle?: string;
  seoDescription?: string;
  image: string;
  description: string;
  formType: "siemens";
};

export const caseStudyContent: CaseStudyType[] = [
  {
    slug: "surgical-plan-approval",
    fullTitle: "Surgical Plan Approval",
    seoTitle: "Surgical Plan Approval Case Study | Athenatec",
    seoDescription:
      "Learn how Athena integrated an external surgical plan approval system with Siemens Opcenter MES for a leading medical device manufacturer.",
    image: "/assets/images/freepik-export-202412191322302WRy-1920x1280.webp",
    description:
      "Our Medical device customer had an external system to get approval for Surgical Plans from the surgeon which had to be integrated to Opcenter in several Operations.",
    formType: "siemens",
  },
  {
    slug: "factory-separation",
    fullTitle: "Factory Separation",
    seoTitle: "Factory Separation Case Study | Athenatec",
    seoDescription:
      "Discover how Athena implemented a factory separation model within Siemens Opcenter MES across multiple medical device manufacturing facilities.",
    image: "/assets/images/FS.webp",
    description:
      "Our customer operates multiple factories manufacturing different medical devices across several production environments. The challenge was to implement a clear factory separation model within the MES system while maintaining visibility of production data and WIP across facilities. Athena designed and implemented a scalable factory modeling solution within Siemens Opcenter that enabled each factory to operate independently while still allowing enterprise-level monitoring and reporting.",
    formType: "siemens",
  },
  {
    slug: "manage-shipper-case",
    fullTitle: "Manage Shipper Case",
    seoTitle: "Manage Shipper Case Study | Athenatec",
    seoDescription:
      "See how Athena enhanced packaging workflows and container traceability in Siemens Opcenter MES for medical device manufacturing.",
    image: "/assets/images/freepik-export-20241219133957E1bW-1920x1280.webp",
    description:
      "The customer required an enhanced packaging process where shipper cases needed to be associated with containers during the packaging stage. Athena implemented a solution within Siemens Opcenter MES that allowed operators to efficiently associate shipper cases with container records while ensuring accurate traceability and compliance. This improved packaging workflow efficiency while providing better shipment tracking and quality assurance.",
    formType: "siemens",
  },
  {
    slug: "optimize-production-client-ui",
    fullTitle: "Optimize Opcenter Execution Electronics Production Client",
    seoTitle: "Opcenter UI Optimization Case Study | Athenatec",
    seoDescription:
      "Explore how Athena optimized the Siemens Opcenter Execution Electronics Production Client UI to streamline shop-floor WIP transactions.",
    image: "/assets/images/close-up-computer-keyboard-1920x1280.webp",
    description:
      "Production Client which is a main UI for Operator in Electronics Suite was optimized to cover maximum WIP transactions.",
    formType: "siemens",
  },
  {
    slug: "wip-main-optimization",
    fullTitle: "Optimize Opcenter Execution Semiconductor Suite WIP Main",
    seoTitle: "Semiconductor WIP UI Optimization | Athenatec",
    seoDescription:
      "Learn how Athena optimized the Opcenter Semiconductor Suite WIP Main UI to reduce clicks, streamline navigation, and improve operator efficiency.",
    image:
      "/assets/images/WhatsApp-Image-2024-07-17-at-10.11.32-e1734616151384.webp",
    description:
      "WIP Main page which is key UI for all the WIP transactions in Semi Suite was optimized to reduce clicks and scrolls and enhanced color codes for better user experience.",
    formType: "siemens",
  },
  {
    slug: "data-correction",
    fullTitle: "Data Correction",
    seoTitle: "MES Data Correction Case Study | Athenatec",
    seoDescription:
      "Discover how Athena implemented an audit-compliant data correction and tracking workflow within Siemens Opcenter MES.",
    image:
      "/assets/images/businessman-compliance-rules-law-regulation-policy-virtual-screen-documents-with-checkbox-lists-1920x1277.webp",
    description:
      "Customer had a requirement to correct collected data and record audit trails for the same.",
    formType: "siemens",
  },
];
