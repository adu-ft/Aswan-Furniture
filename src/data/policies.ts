export type PolicySectionId =
  | 'shipping'
  | 'cancellation'
  | 'returns'
  | 'warranty'
  | 'customised'
  | 'privacy'
  | 'terms'
  | 'support';

export interface PolicySubsection {
  title?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PolicySection {
  id: PolicySectionId;
  number: string;
  shortTitle: string;
  title: string;
  intro?: string[];
  subsections: PolicySubsection[];
}

export const POLICY_EFFECTIVE_DATE = '3 December 2026';

export const SHOWROOM_INFO = {
  businessName: 'Aswan Furniture & Interiors',
  tagline: 'Custom Design. Perfectly Yours.',
  location: 'Banjara Hills, Road No. 12, Hyderabad, Telangana, India.',
  floor: '3rd Floor',
  supportPhoneDisplay: '7075485430',
  supportPhoneFormatted: '+91 70754 85430',
  supportTelHref: 'tel:+917075485430',
  supportEmail: 'aswanfurniture82@gmail.com',
  whatsappHref:
    'https://wa.me/917075485430?text=Hello%20Aswan%20Furniture%20%26%20Interiors%2C%20I%20would%20like%20assistance%20regarding%20a%20customer%20policy%20or%20order.',
} as const;

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'shipping',
    number: '1',
    shortTitle: 'Shipping & Delivery',
    title: 'Shipping & Delivery Policy',
    intro: [
      'At Aswan Furniture & Interiors, we aim to ensure that every product reaches our customers safely and in excellent condition.',
    ],
    subsections: [
      {
        title: 'Order Processing',
        bullets: [
          'Orders will be processed after confirmation of the product specifications, quotation and full payment.',
          'Ready-made products are subject to stock availability.',
          'Customised furniture will be manufactured according to the specifications approved by the customer.',
          'Estimated delivery timelines will be communicated before order confirmation.',
        ],
      },
      {
        title: 'Delivery Arrangements',
        bullets: [
          'We provide delivery through our own delivery arrangements or authorised third-party transport partners.',
          "Delivery availability depends on the customer's location.",
          'Delivery charges, if applicable, will be communicated before order confirmation.',
          'Additional charges for difficult access, special handling or extra services will be communicated in advance.',
        ],
      },
      {
        title: 'Delivery Timeline',
        bullets: [
          'Delivery dates are estimates and may vary depending on production, stock availability, transport and unforeseen circumstances.',
          'If there is a delay, our team will keep the customer informed.',
          'Customers are requested to ensure that someone is available to receive the furniture.',
        ],
      },
      {
        title: 'Delivery Inspection',
        bullets: [
          'Customers are encouraged to inspect the furniture upon delivery.',
          'Any visible damage, missing components or delivery-related concerns should be reported to our team as soon as possible, preferably within 48 hours, with supporting photographs.',
          'Reporting after this period will not automatically remove any applicable consumer rights or warranty coverage.',
        ],
      },
      {
        title: 'Installation',
        bullets: [
          'Installation or assembly will be provided only where applicable and agreed upon at the time of purchase.',
          'Any additional installation charges will be communicated in advance.',
        ],
      },
    ],
  },
  {
    id: 'cancellation',
    number: '2',
    shortTitle: 'Cancellation Policy',
    title: 'Cancellation Policy',
    intro: [
      'We understand that circumstances may change. We aim to handle cancellation requests fairly.',
    ],
    subsections: [
      {
        title: 'Ready-Made Furniture',
        bullets: [
          'Cancellation requests must be submitted before dispatch.',
          'Once the product has been dispatched, cancellation may not be possible.',
          'Any approved cancellation will be reviewed based on the order and delivery status.',
        ],
      },
      {
        title: 'Customised Furniture',
        bullets: [
          'Customers may request cancellation before manufacturing begins.',
          'Once manufacturing or material procurement has started, cancellation may involve deductions for reasonable, documented costs already incurred.',
          'Any applicable deduction will be explained to the customer before the cancellation is finalised.',
        ],
      },
      {
        title: 'Cancellation by Aswan Furniture',
        paragraphs: [
          'If we are unable to fulfil a confirmed order due to stock, production or other business-related circumstances, we will inform the customer and offer an appropriate alternative or refund of the amount paid.',
          'All cancellation requests can be submitted through our official WhatsApp number or customer support email.',
        ],
      },
    ],
  },
  {
    id: 'returns',
    number: '3',
    shortTitle: 'Return & Refund',
    title: 'Return & Refund Policy',
    intro: ['At Aswan Furniture, customer satisfaction is important to us.'],
    subsections: [
      {
        title: 'Eligible Situations',
        paragraphs: [
          'Customers may contact us for assistance in the following situations:',
        ],
        bullets: [
          'Product received in a damaged condition.',
          'Product received with a manufacturing defect.',
          'Product delivered significantly different from the confirmed specifications.',
          'Incorrect product delivered.',
          'Missing components or agreed accessories.',
        ],
      },
      {
        title: 'Reporting an Issue',
        bullets: [
          'Please contact our team as soon as possible, preferably within 48 hours of delivery.',
          'Share your order details and clear photographs or videos showing the issue.',
          'Our team will review the concern and communicate the next steps.',
        ],
      },
      {
        title: 'Resolution',
        paragraphs: ['Depending on the nature of the issue, we may arrange:'],
        bullets: [
          'Repair of the affected product.',
          'Replacement of the affected component.',
          'Replacement of the product, where appropriate.',
          'Refund, where applicable.',
        ],
      },
      {
        title: 'Change of Mind',
        bullets: [
          'Ready-made furniture cannot ordinarily be returned simply because a customer changes their mind after delivery.',
          'Customised furniture made according to customer-approved specifications cannot ordinarily be returned for a change of preference regarding design, colour, size or finish.',
          'These conditions do not exclude remedies available under applicable consumer protection laws for defective, deficient, misdescribed or incorrectly supplied products.',
        ],
      },
      {
        title: 'Refund Processing',
        bullets: [
          'Approved refunds will be processed through the original payment method wherever reasonably possible.',
          'Refund timelines will be communicated after approval and will depend on the payment provider or banking process.',
          'Any deductions, where legally permissible, will be explained transparently.',
        ],
      },
    ],
  },
  {
    id: 'warranty',
    number: '4',
    shortTitle: 'Warranty Policy',
    title: 'Warranty Policy',
    intro: [
      'Aswan Furniture & Interiors aims to provide quality furniture designed for everyday use and long-term value.',
    ],
    subsections: [
      {
        title: 'Warranty Coverage',
        bullets: [
          'Warranty coverage will depend on the product purchased.',
          'The applicable warranty period will be mentioned in the quotation, invoice or written order confirmation.',
          'Eligible manufacturing and workmanship defects will be assessed under the applicable warranty.',
        ],
      },
      {
        title: 'What Is Not Ordinarily Covered',
        bullets: [
          'Damage caused by misuse, accidents or negligence.',
          'Damage caused by prolonged exposure to water or excessive moisture.',
          'Damage caused by unauthorised modifications or repairs.',
          'Normal wear and tear arising from everyday use.',
          'Minor natural variations in solid wood grain, colour and texture.',
          'Damage resulting from improper handling after delivery by the customer or an unrelated third party.',
        ],
      },
      {
        title: 'Natural Wood Characteristics',
        paragraphs: [
          'Solid wood is a natural material. Variations in grain patterns, texture, shades and minor natural markings are normal characteristics and are not automatically considered manufacturing defects.',
        ],
      },
      {
        title: 'Warranty Assistance',
        paragraphs: ['Customers can contact our support team with:'],
        bullets: [
          'Order or invoice details.',
          'Photographs or videos of the concern.',
          'A brief description of the issue.',
        ],
      },
      {
        paragraphs: [
          'Our team will assess the concern and communicate the appropriate resolution.',
        ],
      },
    ],
  },
  {
    id: 'customised',
    number: '5',
    shortTitle: 'Customised Furniture',
    title: 'Customised Furniture Policy',
    intro: [
      'At Aswan Furniture, we believe furniture should complement your home, space and personal preferences.',
      'We offer customisation options for selected products, including beds, sofas, dining furniture and other furniture categories.',
    ],
    subsections: [
      {
        title: 'Customisation Options',
        paragraphs: ['Subject to product feasibility, customers may request:'],
        bullets: [
          'Custom sizes and dimensions.',
          'Different designs and styles.',
          'Material selection, including Sheesham wood, teak wood, engineered wood and other available materials.',
          'Colour and polish finishes.',
          'Fabric and upholstery choices.',
          'Other design modifications agreed upon with our team.',
        ],
      },
      {
        title: 'Order Confirmation',
        bullets: [
          'Final product specifications, dimensions, materials, finish and price will be shared before production.',
          'Production will begin after the customer approves the final specifications and completes the agreed payment.',
          'Customers are responsible for checking the approved dimensions and design details before confirming production.',
        ],
      },
      {
        title: 'Changes After Approval',
        bullets: [
          'Any changes requested after production begins may involve additional costs and revised delivery timelines.',
          'Changes will be undertaken only after mutual confirmation.',
        ],
      },
      {
        title: 'Natural Material Variations',
        bullets: [
          'Solid wood products may have natural differences in colour, grain and texture.',
          'Product photographs and digital references are representative.',
          'Minor variations arising from natural materials and finishing processes are normal.',
        ],
      },
      {
        title: 'Custom Orders',
        paragraphs: [
          'Since customised furniture is manufactured according to individual requirements, cancellation or return requests based solely on a change of preference may not be accepted once production has commenced, subject to applicable consumer rights.',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    number: '6',
    shortTitle: 'Privacy Policy',
    title: 'Privacy Policy',
    intro: [
      'Aswan Furniture & Interiors respects the privacy of its customers and is committed to handling personal information responsibly.',
    ],
    subsections: [
      {
        title: 'Information We Collect',
        paragraphs: [
          'When customers contact us or place an order, we may collect:',
        ],
        bullets: [
          'Name.',
          'Mobile number.',
          'Email address.',
          'Delivery address.',
          'Product preferences and customisation requirements.',
          'Order, quotation and payment-related information.',
        ],
      },
      {
        title: 'How We Use Information',
        paragraphs: ['Customer information may be used for:'],
        bullets: [
          'Responding to enquiries.',
          'Preparing quotations.',
          'Processing and managing orders.',
          'Coordinating delivery and installation.',
          'Providing after-sales and warranty assistance.',
          'Sending relevant business updates where appropriate consent has been obtained.',
        ],
      },
      {
        title: 'Sharing of Information',
        bullets: [
          'We do not sell customer personal information.',
          'Information may be shared with authorised delivery partners, service providers or payment service providers when necessary to fulfil an order or provide a service.',
          'Information may also be disclosed where required by applicable law.',
        ],
      },
      {
        title: 'Data Protection',
        paragraphs: [
          'We take reasonable steps to protect customer information against unauthorised access, misuse or disclosure.',
        ],
      },
      {
        title: 'Customer Requests',
        paragraphs: [
          'Customers may contact us to request access to or correction of their personal information, or to raise concerns regarding its use, subject to applicable law.',
        ],
      },
      {
        title: 'Marketing Communication',
        paragraphs: [
          'Customers may request to stop receiving promotional communications at any time.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'For privacy-related queries, please contact us through our official customer support details.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    number: '7',
    shortTitle: 'Terms & Conditions',
    title: 'Terms & Conditions',
    intro: [
      'By enquiring about or purchasing products from Aswan Furniture & Interiors, customers agree to the applicable terms communicated during the order process.',
    ],
    subsections: [
      {
        title: 'Product Information',
        bullets: [
          'Product photographs are provided for reference and may show representative products.',
          'Actual product appearance may vary slightly due to lighting, display settings, natural materials and finishing.',
          'Product dimensions, material specifications and features will be confirmed in the quotation or order confirmation.',
        ],
      },
      {
        title: 'Pricing',
        bullets: [
          'Prices will be communicated through an official quotation.',
          'Quotations will remain valid for the period specified in them.',
          'GST, delivery, installation and other applicable charges will be communicated before order confirmation.',
          'Prices may change before order confirmation due to material costs, design changes or availability.',
        ],
      },
      {
        title: 'Payment Terms',
        bullets: [
          'Full payment is required before dispatch unless an alternative arrangement is expressly agreed to in writing by Aswan Furniture.',
          'Customers will receive payment details through official business communication channels.',
          'Customers are advised to retain their payment confirmation and invoice.',
          'An enquiry or quotation does not constitute a confirmed order.',
        ],
      },
      {
        title: 'Product Availability',
        bullets: [
          'Ready-made products are subject to stock availability.',
          'Customised products are subject to material availability and production feasibility.',
          'If a confirmed order cannot be fulfilled, the customer will be informed and offered an appropriate resolution.',
        ],
      },
      {
        title: 'Delivery',
        bullets: [
          'Delivery arrangements and estimated timelines will be communicated before order confirmation.',
          'Delivery charges and any additional service charges will be disclosed in advance.',
          'Delivery timelines may change due to circumstances beyond reasonable business control.',
        ],
      },
      {
        title: 'Customer Responsibilities',
        bullets: [
          'Customers should verify product dimensions and specifications before confirming customised orders.',
          'Customers should provide accurate contact and delivery information.',
          'Customers should ensure that the delivery location has sufficient access and space for the furniture.',
        ],
      },
      {
        title: 'Offers & Promotions',
        bullets: [
          'Promotional offers are subject to their stated terms, validity and product availability.',
          'Offers cannot automatically be combined with other promotions.',
          'Any applicable exclusions will be communicated before purchase.',
        ],
      },
      {
        title: 'Consumer Rights',
        paragraphs: [
          'Nothing in these policies is intended to limit or exclude any consumer rights or remedies available under applicable Indian law.',
        ],
      },
    ],
  },
  {
    id: 'support',
    number: '8',
    shortTitle: 'Support & Grievance',
    title: 'Customer Support & Grievance Redressal',
    intro: [
      'We believe in resolving customer concerns in a fair, transparent and timely manner.',
      'For questions relating to orders, delivery, warranty, cancellations, refunds or other concerns, customers can contact our support team.',
    ],
    subsections: [
      {
        paragraphs: [
          'We aim to acknowledge customer grievances within 48 hours and resolve them within the applicable statutory period.',
        ],
      },
    ],
  },
];
